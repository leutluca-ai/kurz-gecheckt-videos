set -e
cd "$(dirname "$0")"; mkdir -p lokal
pip install -q piper-tts==1.9.2 faster-whisper==1.2.1 onnxruntime numpy 2>&1 | grep -v WARNING || true
U=https://huggingface.co/rhasspy/piper-voices/resolve/main/de/de_DE/thorsten/high
for f in de_DE-thorsten-high.onnx de_DE-thorsten-high.onnx.json; do [ -s lokal/$f ] || { curl -fsSL -o lokal/$f.tmp $U/$f && mv lokal/$f.tmp lokal/$f; }; done
[ -d lokal/node_modules/world-atlas ] || npm install --silent --prefix lokal @fontsource/anton@6 @fontsource-variable/inter@6 topojson-client@3 world-atlas@2
echo bereit
