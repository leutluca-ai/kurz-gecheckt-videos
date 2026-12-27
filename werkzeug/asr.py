import sys
from faster_whisper import WhisperModel
import subprocess,numpy as np
def load(f): return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","1","-ar","16000","-f","f32le","-"],capture_output=True).stdout,np.float32)
m=WhisperModel("small",device="cpu",compute_type="int8")
for f in sys.argv[1:]:
    s,_=m.transcribe(load(f),language="de"); print("==",f)
    for x in s: print(f"{x.start:.1f}-{x.end:.1f} nsp={x.no_speech_prob:.2f} {x.text}")
