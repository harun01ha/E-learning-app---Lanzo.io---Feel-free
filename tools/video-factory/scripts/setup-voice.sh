#!/usr/bin/env bash
# One-time setup of the free offline voice (Kokoro, Apache 2.0 licence).
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p .voice
python3 -m venv .voice/venv
.voice/venv/bin/pip install --quiet kokoro-onnx soundfile
base=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
[ -f .voice/kokoro-v1.0.int8.onnx ] || curl -L -o .voice/kokoro-v1.0.int8.onnx "$base/kokoro-v1.0.int8.onnx"
[ -f .voice/voices-v1.0.bin ] || curl -L -o .voice/voices-v1.0.bin "$base/voices-v1.0.bin"
echo "Voice ready."
