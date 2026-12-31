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


# Dunkler Hard-Techno (eigene Komposition, 144 BPM): treibende Kick, rollender Bass, rauer Synthesizer mit Filterfahrt
bpm=144; b=60/bpm; end=T-1.6; drop=round(tl[1]["start"]/b)*b
dist=lambda x,g:np.tanh(x*g)/np.tanh(g)
def kick9():
    t=ts(b*.95); ph=2*np.pi*(47*t+6*(1-np.exp(-t*34))); x=dist(np.sin(ph)*np.exp(-t*4.5),4); x[:200]+=rng.normal(size=200)*np.linspace(.5,0,200); return x*np.minimum(1,(b*.95-t)/.03)
def rumble(m,d): t=ts(d);w=2*np.pi*f(m)*t; return dist(np.sin(w)+.4*np.sin(2*w),2.5)*np.minimum(1,t/.012)*np.minimum(1,(d-t)/.02)
def acid(m,d,cut):                                                     # Obertöne mit Resonanz um die Filterfrequenz
    t=ts(d); f0=f(m); fc=cut*(.35+.65*np.exp(-t*11)); x=0
    for h in range(1,26):
        if f0*h<9000: r=f0*h/fc; x=x+np.sin(2*np.pi*f0*h*t)/h/(1+r**4)*(1+2.2*np.exp(-((r-1)*4)**2))
    return dist(x,3)*np.minimum(1,t/.003)*np.minimum(1,(d-t)/.012)
def stab(m,d=.42):
    t=ts(d); x=sum(np.sin(2*np.pi*f(n)*h*t*(1+dt))/h for n in(m,m+3,m+7) for h in range(1,6) for dt in(-.005,.005)); return dist(x/4,1.8)*np.exp(-t*9)*np.minimum(1,t/.003)
def hat(d=.05): t=ts(d); return hp(rng.normal(size=len(t)),2)*np.exp(-t*80)*.24
def ohat(): t=ts(.16); return hp(rng.normal(size=len(t)),2)*np.exp(-t*20)*.2
def boom(): t=ts(1.6); return np.sin(2*np.pi*(36*t+12*(1-np.exp(-t*12))))*np.exp(-t*2.6)
def crash(): t=ts(1.8); return hp(rng.normal(size=len(t)))*np.exp(-t*5)*.3
K=kick9(); seq=[40,-1,40,52,-1,41,40,-1,40,47,-1,40,43,-1,41,-1]; shift=[0,0,1,-2]
t=ts(drop); add(0,hp(rng.normal(size=len(t)))*(t/drop)**2*.35,.6); add(0,boom(),.6); i=0
while i*b/4<drop-1e-6:
    n=seq[i%16]
    if n>0: add(i*b/4,acid(n,b*.23,400+2200*i*b/4/drop),.16)
    if i%4==0: add(i*b/4,clap(),.15+.3*i*b/4/drop)
    i+=1
q=0
while drop+q*b<end-.01:
    t0=drop+q*b; bar=q//4; s=shift[(bar//2)%4]; brk=bar%8==7 and q%4==3
    if not brk: add(t0,K,.66)
    else: [add(t0+j*b/4,clap(),.3+.1*j) for j in range(4)]
    for j in(1,2,3): add(t0+j*b/4,rumble(28+s,b*.22),.26 if j==2 else .18)
    if q%2: add(t0,clap(),.42)
    add(t0+b/2,ohat(),.75,.15)
    cut=900+2600*(.5-.5*np.cos(2*np.pi*(q%32)/32))
    for j in range(4):
        add(t0+j*b/4,hat(),.3 if j%2 else .18,-.3); n=seq[(q%4)*4+j]
        if n>0: add(t0+j*b/4,acid(n+s,b*.23,cut),.17,.25*(-1)**j)
    if bar%2 and q%4 in(0,2): add(t0+b*.75,stab(64+s),.12,.3 if q%4 else -.3)
    q+=1
def whoosh():
    t=ts(.45); x=np.cumsum(rng.normal(size=len(t))); x=x-np.convolve(x,np.ones(60)/60,'same'); return x/abs(x).max()*np.sin(np.pi*t/.45)**2
for s in tl[1:]: add(s["start"]-.05,whoosh(),.35); add(s["start"]+.05,crash(),.1)
add(end,boom(),1.); add(end,crash(),.5); add(end,acid(40,1.2,1800),.25)
x=mix[:N]; x[-int(.8*sr):]*=np.linspace(1,0,int(.8*sr))[:,None]
x=np.tanh(x*1.3); x*=.85/abs(x).max()
w=wave.open(k+"_mus.wav","wb"); w.setparams((2,2,sr,0,"NONE","")); w.writeframes((x*32767).astype("<i2").tobytes())
