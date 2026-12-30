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


# Trap: tiefer 808-Bass, Snare auf der Drei, Hi-Hat-Wirbel, dunkle Glocken und Streicher (Standard für den Nachrichtenüberblick)
bpm=146; b=60/bpm; end=T-1.6; drop=round(tl[1]["start"]/b)*b
dist=lambda x,g:np.tanh(x*g)/np.tanh(g)
def k808(m,d,sl=0):
    t=ts(d); fr=f(m)*(1+3.5*np.exp(-t*38))*2**(sl/12*np.clip((t-d*.55)/(d*.3),0,1)); x=np.sin(2*np.pi*np.cumsum(fr)/sr); return dist(x+.12*np.sin(4*np.pi*np.cumsum(fr)/sr),2.6)*np.exp(-t*1.5)*np.minimum(1,t/.002)*np.minimum(1,(d-t)/.03)
def snare(): t=ts(.24); return (np.sin(2*np.pi*190*t)*np.exp(-t*24)*.7+hp(rng.normal(size=len(t)))*np.exp(-t*17)*.55)*np.minimum(1,t/.001)
def hat(d=.045): t=ts(d); return hp(rng.normal(size=len(t)),2)*np.exp(-t*95)*.22
def ohat(): t=ts(.22); return hp(rng.normal(size=len(t)),2)*np.exp(-t*15)*.16
def bell(m,d=1.3):
    t=ts(d); w=2*np.pi*f(m)*t; return (np.sin(w+1.6*np.sin(3.5*w)*np.exp(-t*7))+.35*np.sin(2.01*w)*np.exp(-t*5))*np.exp(-t*3.4)*np.minimum(1,t/.003)
def strg(m,d):
    t=ts(d); x=sum(sum(np.sin(2*np.pi*f(m)*h*t*(1+dt))/h for h in range(1,7)) for dt in(-.004,.004))/3; return x*np.exp(-t*7)*np.minimum(1,t/.012)
def boom(): t=ts(1.6); return np.sin(2*np.pi*(36*t+12*(1-np.exp(-t*12))))*np.exp(-t*2.6)
def crash(): t=ts(1.8); return hp(rng.normal(size=len(t)))*np.exp(-t*5)*.3
root=[38,38,34,33]; pos=[0,1.5,2.5,4,5.5,6.5]; mel=[[74,77,76,69,72,70],[74,77,81,79,77,74],[74,77,76,70,72,70],[73,76,74,69,73,69]]; ch=[[50,57,62],[50,57,62],[46,53,58],[45,52,57]]
t=ts(drop); add(0,hp(rng.normal(size=len(t)))*(t/drop)**2*.3,.5)
i=0
while i*b<drop-1e-6: add(i*b,bell(74 if i%2==0 else 69),.22,.2*(-1)**i); i+=1
add(0,boom(),.7); q=0
while drop+q*b<end-.01:
    t0=drop+q*b; bar=q//8; h=q%8; r=root[bar%4]              # ein Takt = 8 Schläge (halbes Tempo)
    if h==0:
        add(t0,k808(r,b*2.4),.62)
        for p,m in zip(pos,mel[bar%4]):
            if t0+p*b<end: add(t0+p*b,bell(m),.2,.35 if p%2 else -.35)
    if h==3: add(t0,k808(r,b*.9),.5)
    if h==5: add(t0+b/2,k808(r,b*2.2,5 if bar%2 else -2),.55)
    if h==4: add(t0,snare(),.75)
    if h==7 and bar%2: add(t0+b/2,snare(),.35)
    n=2 if h not in(3,7) else (6 if h==7 else 4)
    for j in range(n): add(t0+j*b/n,hat(),.55 if j%2==0 else .35,.3*(-1)**q)
    if h==2: add(t0+b/2,ohat(),.6,-.2)
    for j in range(2): add(t0+j*b/2,strg(ch[bar%4][(h+j)%3],b*.45),.13,-.4 if j else .4)
    q+=1
def whoosh():
    t=ts(.45); x=np.cumsum(rng.normal(size=len(t))); x=x-np.convolve(x,np.ones(60)/60,'same'); return x/abs(x).max()*np.sin(np.pi*t/.45)**2
for s in tl[1:]: add(s["start"]-.05,whoosh(),.35); add(s["start"]+.05,crash(),.1)
add(end,k808(38,1.5),.8); add(end,crash(),.4); add(end,bell(74,1.5),.3)
x=mix[:N]; x[-int(.8*sr):]*=np.linspace(1,0,int(.8*sr))[:,None]
x=np.tanh(x*1.3); x*=.85/abs(x).max()
w=wave.open(k+"_mus.wav","wb"); w.setparams((2,2,sr,0,"NONE","")); w.writeframes((x*32767).astype("<i2").tobytes())
