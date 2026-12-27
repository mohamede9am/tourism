"""Records the audio stops with voices whose licences allow selling what they say, and measures every sentence.

  pip install kokoro-onnx supertonic soundfile
  pnpm --filter @siyaha/api exec tsx ../scripts/audio/lines.mts > /tmp/lines.json
  python3 scripts/audio/narrate.py /tmp/lines.json --models /path/to/models [--only great-pyramid]

English is read by Kokoro (Apache 2.0), Arabic by Supertonic 3 (OpenRAIL-M). A person's own recording can take the
place of either: put the mp3 where this writes it, and correct the times in web/lib/audio/recordings.json.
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


def arabic(_models):
    from supertonic import TTS

    voice = TTS()
    style = voice.get_voice_style("M5")

    def say(text):
        sound, _ = voice.synthesize(text, voice_style=style, total_steps=16, speed=0.98, lang="ar")
        return trimmed(np.squeeze(sound), voice.sample_rate)

    return say


VOICES = {"en": english, "ar": arabic}


def record(job, say):
    parts, starts, at = [np.zeros(int(LEAD * RATE))], [], LEAD
    for chapter in job["chapters"]:
        begins = []
        for index, line in enumerate(chapter):
            begins.append(round(at, 2))
            pause = AFTER_CHAPTER if index == len(chapter) - 1 else AFTER_LINE
            parts += [say(line), np.zeros(int(pause * RATE))]
            at += sum(len(part) for part in parts[-2:]) / RATE
        starts.append(begins)
    parts.append(np.zeros(int(TAIL * RATE)))
    return np.concatenate(parts), starts


def main():
    options = argparse.ArgumentParser()
    options.add_argument("lines", type=pathlib.Path)
    options.add_argument("--models", type=pathlib.Path, required=True)
    options.add_argument("--only")
    chosen = options.parse_args()
    known = json.loads(TIMES.read_text()) if TIMES.exists() else {}
    voices = {}
    SOUND.mkdir(parents=True, exist_ok=True)
    for job in json.loads(chosen.lines.read_text()):
        language, name = job["language"], f"{job['id']}.{job['language']}"
        if chosen.only not in (None, job["id"]) or language not in VOICES:
            continue
        say = voices.setdefault(language, None) or VOICES[language](chosen.models)
        voices[language] = say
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
