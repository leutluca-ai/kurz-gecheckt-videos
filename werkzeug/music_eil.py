import sys,json,numpy as np,wave
k=sys.argv[1]; sr=48000; T=int(open(k+'.T').read()); N=T*sr; rng=np.random.default_rng(5)
tl=json.load(open(k+'.json')); mix=np.zeros((N+sr*3,2))
cfg={"kuba":(144,[[57,60,64],[57,60,64],[53,57,60],[55,59,62]],[0,2,1,2,0,2,1,2]),"ries":(112,[[57,60,64],[53,57,60],[60,64,67],[55,59,62]],[0,2,1,2,0,2,1,2]),
"polar":(96,[[62,65,69],[58,62,65],[65,69,72],[60,64,67]],[0,1,2,1,2,1,0,1]),
"news":(100,[[57,60,64],[53,57,60],[50,53,57],[52,55,59]],[0,-1,1,-1,2,-1,1,-1]),
"libanon":(100,[[57,60,64],[53,57,60],[50,53,57],[52,55,59]],[0,-1,1,-1,2,-1,1,-1]),
"okto":(118,[[60,64,67],[57,60,64],[53,57,60],[55,59,62]],[0,-1,2,1,-1,2,0,1])}
bpm,ch,pat=cfg.get(k,cfg["kuba"]); b=60/bpm; f=lambda m:440*2**((m-69)/12)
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


# Eilmeldungs-Beat: schneller und härter als music_hart.py, tiefere Melodie in d-Moll, Alarmsirene
bpm=168; b=60/bpm; end=T-1.6; drop=round(tl[1]["start"]/b)*b
dist=lambda x,g:np.tanh(x*g)/np.tanh(g)
def hkick():
    t=ts(b*.92); ph=2*np.pi*(52*t+7.5*(1-np.exp(-t*30))); x=dist(np.sin(ph)*np.exp(-t*2.6)+.3*np.sin(2*ph)*np.exp(-t*4),11); x[:240]+=rng.normal(size=240)*np.linspace(.6,0,240); return x*np.minimum(1,(b*.92-t)/.03)
def rbass(m,d): t=ts(d);w=2*np.pi*f(m)*t; return dist(np.sin(w)+.5*np.sin(2*w)+.3*np.sin(3*w),3)*np.minimum(1,t/.01)*np.minimum(1,(d-t)/.02)
def lead(m,d):
    t=ts(d); x=sum(sum(np.sin(2*np.pi*f(m)*h*t*(1+dt))/h for h in range(1,9)) for dt in(-.006,0,.006))/3; return dist(x,2.2)*np.exp(-t*5)*np.minimum(1,t/.004)
def boom(): t=ts(1.6); return np.sin(2*np.pi*(36*t+12*(1-np.exp(-t*12))))*np.exp(-t*2.6)
def crash(): t=ts(1.8); return hp(rng.normal(size=len(t)))*np.exp(-t*5)*.35
K=hkick(); root=[38,38,39,36]; mels=[[62,62,-1,63,62,-1,57,-1,62,62,-1,65,63,-1,62,-1],[74,-1,70,-1,69,-1,65,63,62,-1,63,65,-1,63,62,-1]]
t=ts(drop); x=hp(rng.normal(size=len(t)))*(t/drop)**2*.35; add(0,x,.6)            # Anstieg
i=0
while i*b<drop-1e-6:
    add(i*b,boom(),.45); [add(i*b+j*b/(2 if i*b<drop/2 else 4),clap(),.12+.25*i*b/drop) for j in range(2 if i*b<drop/2 else 4)]; i+=1
q=0
while drop+q*b<end-.01:
    t0=drop+q*b; bar=q//4; r=root[bar%4]; brk=(bar%8==7 and q%4>=2)
    if not brk: add(t0,K,.62)
    else: [add(t0+j*b/4,K[:int(b/4*sr)],.5) for j in range(4)]
    [add(t0+j*b/4,rbass(r,b*.23),.2) for j in(1,2,3)]
    if bar%4==3 and q%4==3: add(t0+b/2,K[:int(b/2*sr)],.5)
    if q%2: add(t0,clap(),.45)
    add(t0+b/2,shk(.09),.7,.2)
    for j in range(4):
        add(t0+j*b/4,shk(.03),.22,-.3)
        n=mels[bar//2%2][(q%4)*4+j]
        if n>0: add(t0+j*b/4,lead(n+(r-38),b*.4),.15,.35*(-1)**j)
    q+=1
def sirene(d=1.1):
    t=ts(d); fr=np.where(np.floor(t*5)%2,740.,988.); x=np.sin(2*np.pi*np.cumsum(fr)/sr); return dist(x,2.5)*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.15)
add(0,sirene(),.16); add(0,boom(),.9); add(0,crash(),.4)
for s in tl[2::2]: add(s["start"]-.1,sirene(.4),.07)
def whoosh():
    t=ts(.45); x=np.cumsum(rng.normal(size=len(t))); x=x-np.convolve(x,np.ones(60)/60,'same'); return x/abs(x).max()*np.sin(np.pi*t/.45)**2
for s in tl[1:]: add(s["start"]-.05,whoosh(),.4); add(s["start"]+.05,crash(),.16)
add(end,boom(),1.); add(end,crash(),.6); add(end,lead(69,1.2),.2)
x=mix[:N]; x[-int(.8*sr):]*=np.linspace(1,0,int(.8*sr))[:,None]
x=np.tanh(x*1.3); x*=.85/abs(x).max()
w=wave.open(k+"_mus.wav","wb"); w.setparams((2,2,sr,0,"NONE","")); w.writeframes((x*32767).astype("<i2").tobytes())
