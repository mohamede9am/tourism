"""Mixes the audio stops from their sentences, and measures when each one starts.

  pip install kokoro-onnx soundfile
  pnpm --filter @siyaha/api exec tsx ../scripts/audio/lines.mts > /tmp/lines.json
  python3 scripts/audio/arabic.py /tmp/lines.json /tmp/clips --model /path/to/VoxCPM2
  python3 scripts/audio/narrate.py /tmp/lines.json --models /path/to/kokoro --clips /tmp/clips [--only great-pyramid.ar]

A sentence is taken from the clips folder when it is there, whoever said it: `arabic.py`, another service or a person.
Its name is <stop>.<language>.<chapter>.<line>.wav, counted from 0. English that has no clip is read by Kokoro (Apache
2.0). Another language with a missing sentence is not mixed at all.
"""

import argparse
import hashlib
import json
import pathlib
import subprocess

import numpy as np
import soundfile

ROOT = pathlib.Path(__file__).resolve().parents[2]
SOUND = ROOT / "web" / "public" / "audio"
TIMES = ROOT / "web" / "lib" / "audio" / "recordings.json"
RATE = 44_100
LEAD, AFTER_LINE, AFTER_CHAPTER, TAIL = 0.4, 0.45, 1.3, 1.2
QUIET = 0.01


def trimmed(sound, rate):
    """Without the silence a voice leaves at both ends, and at the rate everything is mixed at."""
    loud = np.flatnonzero(np.abs(sound) > QUIET)
    sound = sound[max(loud[0] - rate // 50, 0) : loud[-1] + rate // 12]
    steps = np.arange(0, len(sound), rate / RATE)
    return np.interp(steps, np.arange(len(sound)), sound).astype(np.float32)


def english(models):
    from kokoro_onnx import Kokoro

    voice = Kokoro(str(models / "kokoro-v1.0.onnx"), str(models / "voices-v1.0.bin"))
    return lambda text: trimmed(*voice.create(text, voice="af_heart", speed=0.94, lang="en-us"))


VOICES = {"en": english}


def sayer(job, chosen, voices):
    """How to say a sentence of this stop, or nothing when a sentence has neither a clip nor a voice."""
    language = job["language"]

    def clip(chapter, line):
        return chosen.clips / f"{job['id']}.{language}.{chapter}.{line}.wav" if chosen.clips else None

    places = [(c, i) for c, lines in enumerate(job["chapters"]) for i in range(len(lines))]
    missing = [place for place in places if not (clip(*place) and clip(*place).exists())]
    if missing and language not in VOICES:
        print(job["id"], language, "is not mixed: no sentence", missing[0])
        return None
    if missing and language not in voices:
        voices[language] = VOICES[language](chosen.models)

    def say(chapter, line):
        if (chapter, line) in missing:
            return voices[language](job["chapters"][chapter][line])
        return trimmed(*soundfile.read(clip(chapter, line)))

    return say


def record(job, say):
    parts, starts, at = [np.zeros(int(LEAD * RATE))], [], LEAD
    for number, chapter in enumerate(job["chapters"]):
        begins = []
        for index in range(len(chapter)):
            begins.append(round(at, 2))
            pause = AFTER_CHAPTER if index == len(chapter) - 1 else AFTER_LINE
            parts += [say(number, index), np.zeros(int(pause * RATE))]
            at += sum(len(part) for part in parts[-2:]) / RATE
        starts.append(begins)
    parts.append(np.zeros(int(TAIL * RATE)))
    return np.concatenate(parts), starts


def main():
    options = argparse.ArgumentParser()
    options.add_argument("lines", type=pathlib.Path)
    options.add_argument("--models", type=pathlib.Path, required=True)
    options.add_argument("--clips", type=pathlib.Path)
    options.add_argument("--only", help="one stop in one language, such as great-pyramid.ar")
    chosen = options.parse_args()
    known = json.loads(TIMES.read_text()) if TIMES.exists() else {}
    voices = {}
    SOUND.mkdir(parents=True, exist_ok=True)
    for job in json.loads(chosen.lines.read_text()):
        name = f"{job['id']}.{job['language']}"
        if chosen.only not in (None, name):
            continue
        say = sayer(job, chosen, voices)
        if say is None:
            continue
        sound, starts = record(job, say)
        draft = SOUND / f"{name}.wav"
        soundfile.write(draft, sound, RATE)
        level = "loudnorm=I=-16:TP=-1.5:LRA=11"
        command = ["ffmpeg", "-y", "-loglevel", "error", "-i", draft, "-af", level, "-ac", "1", "-ar", str(RATE)]
        subprocess.run([*command, "-b:a", "64k", SOUND / f"{name}.mp3"], check=True)
        draft.unlink()
        mark = hashlib.sha256((SOUND / f"{name}.mp3").read_bytes()).hexdigest()[:8]
        known[name] = {"src": f"/audio/{name}.mp3?v={mark}", "seconds": round(len(sound) / RATE, 2), "starts": starts}
        print(name, known[name]["seconds"], "seconds")
    TIMES.write_text(json.dumps(known, indent=2) + "\n")


main()
