"""Lets VoxCPM2 run on an ordinary computer without a graphics card, in about 6 GB of memory."""

import ctypes
import gc
import json
import os
import pathlib
import tempfile

import safetensors
import torch
import voxcpm.model.voxcpm2 as model
from voxcpm import VoxCPM

# Sentences are short. The model's own window is many times longer, and looking through it takes most of the time.
WINDOW = 640


def tidy():
    gc.collect()
    ctypes.CDLL("libc.so.6").malloc_trim(0)


def empty(layer):
    """A layer without weights of its own: they are about to be loaded."""

    def build(self, *args, **named):
        layer(self, *args, **{**named, "device": "meta"})

    return build


def build_empty(build):
    def built(self, *args, **named):
        linear, table = torch.nn.Linear.__init__, torch.nn.Embedding.__init__
        torch.nn.Linear.__init__, torch.nn.Embedding.__init__ = empty(linear), empty(table)
        try:
            build(self, *args, **named)
        finally:
            torch.nn.Linear.__init__, torch.nn.Embedding.__init__ = linear, table

    return built


def one_by_one(path, *_args, **_named):
    """Copies the weights into memory while giving the file's pages back."""
    weights, handle = {}, os.open(path, os.O_RDONLY)
    file = safetensors.safe_open(path, "pt")
    for index, name in enumerate(list(file.keys())):
        if index % 40 == 0:
            file = safetensors.safe_open(path, "pt")
            os.posix_fadvise(handle, 0, 0, os.POSIX_FADV_DONTNEED)
        weight = file.get_tensor(name)
        # The table of words is large and hardly read, so it stays in the file.
        weights[name] = weight if "embed_tokens" in name else weight.clone()
    os.close(handle)
    return weights


def take(self, weights, strict=True):
    done = torch.nn.Module.load_state_dict(self, weights, strict=strict, assign=True)
    weights.clear()
    return done


def short_window(folder):
    """The model's folder again, as links, with a shorter window in its settings."""
    copy = pathlib.Path(tempfile.mkdtemp())
    for file in folder.iterdir():
        if file.name != "config.json":
            (copy / file.name).symlink_to(file.resolve())
    settings = json.loads((folder / "config.json").read_text())
    (copy / "config.json").write_text(json.dumps({**settings, "max_length": WINDOW}))
    return copy


def load(folder):
    model.pick_runtime_dtype = lambda _device, _dtype: "bfloat16"
    model.VoxCPM2Model.__init__ = build_empty(model.VoxCPM2Model.__init__)
    model.VoxCPM2Model.load_state_dict = take
    model.load_file = one_by_one
    options = {"zipenhancer_model_path": None, "enable_denoiser": False, "optimize": False, "device": "cpu"}
    voice = VoxCPM(str(short_window(folder)), **options)
    tidy()
    return voice
