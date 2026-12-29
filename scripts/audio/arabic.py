"""Says the Arabic sentences of the audio stops with VoxCPM2 (Apache 2.0), one file for each sentence.

  pip install voxcpm soundfile
  python3 scripts/audio/arabic.py /tmp/lines.json /tmp/clips --model /path/to/VoxCPM2 [--take 2]

The guide's voice was designed with the model from a description; it is nobody's own voice. Both files in `voice/` are
that voice: the first gives its sound, the second its Egyptian way of speaking. A sentence that already has a file is
left alone, so delete the ones that came out badly and run it again with another `--take`.
"""

import argparse
import json
import pathlib
import re

import numpy as np
import soundfile
import torch
from low_memory import load, tidy

VOICE = pathlib.Path(__file__).parent / "voice"
SAID = "بُص عليه كده. من تحت، لحد فوق خالص. ودلوقتي، تخيّل إنه مش موجود."
MARKS = re.compile("[\u064b-\u0652]")


def main():
    options = argparse.ArgumentParser()
    options.add_argument("lines", type=pathlib.Path)
    options.add_argument("clips", type=pathlib.Path)
    options.add_argument("--model", type=pathlib.Path, required=True)
    options.add_argument("--take", type=int, default=1)
    chosen = options.parse_args()
    chosen.clips.mkdir(parents=True, exist_ok=True)
    wanted = [
        (chosen.clips / f"{job['id']}.ar.{chapter}.{line}.wav", text, chosen.take * 100 + chapter * 10 + line)
        for job in json.loads(chosen.lines.read_text())
        if job["language"] == "ar"
        for chapter, lines in enumerate(job["chapters"])
        for line, text in enumerate(lines)
    ]
    wanted = [item for item in wanted if not item[0].exists()]
    voice = load(chosen.model) if wanted else None
    for file, text, seed in wanted:
        torch.manual_seed(seed)
        # Room for a slow reading, so that a sentence that never ends is stopped.
        room = max(30, int(len(MARKS.sub("", text)) * 1.15))
        with torch.inference_mode():
            sound = voice.generate(
                text=text,
                reference_wav_path=str(VOICE / "guide.flac"),
                prompt_wav_path=str(VOICE / "guide-egyptian.flac"),
                prompt_text=SAID,
                cfg_value=2.0,
                inference_timesteps=10,
                retry_badcase=False,
                max_len=room,
            )
        soundfile.write(file, np.asarray(sound), voice.tts_model.sample_rate)
        tidy()
        print(file.name, flush=True)


main()
