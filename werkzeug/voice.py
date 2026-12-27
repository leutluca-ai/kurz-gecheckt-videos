import sys,re,json,difflib,warnings; warnings.filterwarnings("ignore")
import numpy as np, onnxruntime as ort
from piper import PiperVoice, SynthesisConfig
from faster_whisper import WhisperModel
sys.path.insert(0,"."); from scripts import V
k=sys.argv[1]; T=60.0
v=PiperVoice.load("lokal/de_DE-thorsten-high.onnx"); sr=v.config.sample_rate
W=WhisperModel("small",device="cpu",compute_type="int8",cpu_threads=int(__import__("os").environ.get("OMP_NUM_THREADS",4)))
def syn(t,ls):
    a=np.concatenate([c.audio_float_array for c in v.synthesize(t,SynthesisConfig(length_scale=ls,noise_scale=.6,noise_w_scale=.7))])
    i=np.where(abs(a)>.012)[0]; a=a[max(0,i[0]-1200):i[-1]+2200].copy()
    a[:200]*=np.linspace(0,1,200); a[-600:]*=np.linspace(1,0,600); return a
n=lambda z:re.sub(r"[^a-zäöüß0-9]","",z.lower())
def score(a,t):
    x=np.interp(np.arange(0,len(a)/sr,1/16000),np.arange(len(a))/sr,a).astype(np.float32)
    h=" ".join(q.text for q in W.transcribe(np.pad(x,8000),language="de",beam_size=1,temperature=0)[0])
    return difflib.SequenceMatcher(None,n(t),n(h),autojunk=False).ratio(),h
takes=[]
for sc in V[k]:
    row=[]
    for t,alt in sc:
        best=(-1,)
        for j in range(4):
            a=syn(t,.93); r,h=score(a,alt or t)
            if r>best[0]: best=(r,a,h)
            if r>.99: break
        row.append(best); print(f"{best[0]:.2f} {len(best[1])/sr:.2f}s {best[2]}",flush=True)
    takes.append(row)
speech=sum(len(b[1])/sr for r in takes for b in r)
import math
ns=len(takes); ni=sum(len(r)-1 for r in takes); hold=1.6
T=float(math.ceil(speech+hold+.25+(ns-1)*.7+ni*.25)); g=(T-hold-.25-speech)/(1.4*2*(ns-1)/2+ni*.5)*.5
L=(T-hold-.25-speech-ni*.25)/(ns-1)
print("T",T,"L",L)
out=np.zeros(int(T*sr)); t=0; tl=[]
for r in takes:
    s=t; t+=0.25 if not tl else L*.68
    c=[]
    for i,b in enumerate(r):
        if i: t+=.25
        p=int(t*sr); a=b[1]; out[p:p+len(a)]+=a[:len(out)-p]; d=len(a)/sr; c.append([round(t-s,3),round(d,3)]); t+=d
    t+=L*.32 if len(tl)<ns-1 else 0
    tl.append({"start":round(s,3),"cues":c})
print("end",round(t,2))
import wave
w=wave.open(f"{k}_vo.wav","wb"); w.setparams((1,2,sr,0,"NONE","")); w.writeframes((np.clip(out,-1,1)*32767).astype("<i2").tobytes()); w.close()
json.dump(tl,open(f"{k}.json","w"))

open(k+".T","w").write(str(int(T)))
