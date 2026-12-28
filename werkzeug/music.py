import sys,json,numpy as np,wave
k=sys.argv[1]; sr=48000; T=int(open(k+'.T').read()); N=T*sr; rng=np.random.default_rng(5)
tl=json.load(open(k+'.json')); mix=np.zeros((N+sr*3,2))
cfg={"kuba":(144,[[57,60,64],[57,60,64],[53,57,60],[55,59,62]],[0,2,1,2,0,2,1,2]),"ries":(112,[[57,60,64],[53,57,60],[60,64,67],[55,59,62]],[0,2,1,2,0,2,1,2]),
"polar":(96,[[62,65,69],[58,62,65],[65,69,72],[60,64,67]],[0,1,2,1,2,1,0,1]),
"news":(100,[[57,60,64],[53,57,60],[50,53,57],[52,55,59]],[0,-1,1,-1,2,-1,1,-1]),
"libanon":(100,[[57,60,64],[53,57,60],[50,53,57],[52,55,59]],[0,-1,1,-1,2,-1,1,-1]),
"ernst":(84,[[57,60,64],[53,57,60],[50,53,57],[52,55,59]],[0,-1,-1,-1,2,-1,-1,-1]),
"okto":(118,[[60,64,67],[57,60,64],[53,57,60],[55,59,62]],[0,-1,2,1,-1,2,0,1])}
bpm,ch,pat=cfg.get(__import__("os").environ.get("STIMMUNG",k),cfg["kuba"]); b=60/bpm; f=lambda m:440*2**((m-69)/12)
def add(t,x,g=1,pan=0):
    p=int(t*sr); x=x[:max(0,len(mix)-p)]; mix[p:p+len(x),0]+=x*g*(1-max(0,pan)); mix[p:p+len(x),1]+=x*g*(1+min(0,pan))
def ts(d): return np.arange(int(d*sr))/sr
def pluck(m,d=.7):
    t=ts(d);w=f(m)*2*np.pi*t; return (np.sin(w)+.35*np.sin(4*w)*np.exp(-t*18)+.18*np.sin(2*w))*np.exp(-t*6)*np.minimum(1,t/.003)
def pad(c,d):
    t=ts(d); e=np.minimum(1,t/.4)*np.minimum(1,(d-t)/.4); return sum(np.sin(2*np.pi*f(m)*t*(1+dt))/3 for m in c for dt in(0,.003))*e
def bass(m,d): t=ts(d);w=2*np.pi*f(m)*t; return (np.sin(w)+.25*np.sin(2*w)+.12*np.sin(3*w))*np.exp(-t*3)*np.minimum(1,t/.006)
def kick(): t=ts(.28); return np.sin(2*np.pi*(48*t+9*(1-np.exp(-t*28))))*np.exp(-t*13)
def hp(x,n=1):
    for _ in range(n): x=np.diff(x,prepend=0)
    return x
def shk(d=.06): t=ts(d); return hp(rng.normal(size=len(t)),2)*np.exp(-t*70)*.25
def clap(): t=ts(.18); return hp(rng.normal(size=len(t)))*np.exp(-t*28)*.4

end=T-1.6; bar=0
def saw(m,d):
    t=ts(d); return sum(np.sin(2*np.pi*f(m)*h*t)/h for h in range(1,7))*np.exp(-t*9)*np.minimum(1,t/.004)
def boom(): t=ts(1.6); return np.sin(2*np.pi*(38*t+10*(1-np.exp(-t*12))))*np.exp(-t*2.8)
while bar*4*b<end:
    c=ch[bar%4]; t0=bar*4*b; full=bar>=1
    add(t0,pad(c,4*b),.13)
    for i in range(16):
        t=t0+i*b/4
        if t>=end: break
        add(t,saw(c[0]-24+(12 if i%4==2 else 0),.2),.2 if i%4 else .1)
        if full: add(t,shk(.04),.32 if i%4==2 else .16,.3*(-1)**i)
        if i%2==0: add(t,pluck(c[pat[i//2]]+12,.35),.2,.4*(-1)**(i//2))
    for q in range(4):
        t=t0+q*b
        if t>=end: break
        add(t,kick(),.75)
        if full and q%2: add(t,clap(),.3)
    if bar%4==3:
        for i in range(8):
            if t0+3*b+i*b/8<end: add(t0+3*b+i*b/8,clap(),.05+.025*i)
    bar+=1
for i in range(6): add(i*b/2,pluck(81 if i%2==0 else 76,.3),.3)
add(0,boom(),.8); add(end,boom(),.9); add(end,pluck(69,1.5),.35); add(end,pluck(76,1.5),.25)
def whoosh():
    t=ts(.45); x=np.cumsum(rng.normal(size=len(t))); x=x-np.convolve(x,np.ones(60)/60,'same'); return x/abs(x).max()*np.sin(np.pi*t/.45)**2
for s in tl[1:]: add(s["start"]-.05,whoosh(),.4); add(s["start"]+.2,boom(),.35)
x=mix[:N]; x[-int(.8*sr):]*=np.linspace(1,0,int(.8*sr))[:,None]
x=np.tanh(x*1.1); x*=.8/abs(x).max()
w=wave.open(k+"_mus.wav","wb"); w.setparams((2,2,sr,0,"NONE","")); w.writeframes((x*32767).astype("<i2").tobytes())
