import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
SR=48000;D=22.4;N=int(SR*(D+1));mus=np.zeros((N,2));fx=np.zeros((N,2));rg=np.random.default_rng(7)
def bp(x,lo,hi,o=2):
    if lo and hi:s=butter(o,[lo,hi],'band',fs=SR,output='sos')
    elif lo:s=butter(o,lo,'high',fs=SR,output='sos')
    else:s=butter(o,hi,'low',fs=SR,output='sos')
    return sosfilt(s,x)
def add(b,t,x,g=1,p=0):
    i=int(t*SR)
    if i<0:x=x[-i:];i=0
    if i>=N:return
    x=x[:N-i];b[i:i+len(x),0]+=x*g*np.sqrt((1-p)/2)*1.41;b[i:i+len(x),1]+=x*g*np.sqrt((1+p)/2)*1.41
T=lambda d:np.arange(int(d*SR))/SR
def kick():t=T(.45);return np.sin(2*np.pi*(46*t+ (105/28)*(1-np.exp(-28*t))))*np.exp(-7*t)
def boom():t=T(2.2);return (np.sin(2*np.pi*(36*t+(70/12)*(1-np.exp(-12*t))))*np.exp(-2.2*t)+.25*bp(rg.normal(size=len(t)),0,300)*np.exp(-6*t))
def hat(d=.05):t=T(d*3);return bp(rg.normal(size=len(t)),7500,0)*np.exp(-t/d*2.2)
def clap():
    t=T(.3);n=bp(rg.normal(size=len(t)),900,5200);e=sum(np.where(t>=o,np.exp(-(t-o)*(90 if o<.02 else 17)),0) for o in(0,.011,.023));return n*e*.5
def tick(f=1900,d=.05):t=T(d*4);return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.71*t))*np.exp(-t/d*2.5)*.5
def clack(f):t=T(.12);return (bp(rg.normal(size=len(t)),700,4200)*np.exp(-t*85)+.7*np.sin(2*np.pi*f*t)*np.exp(-t*60))*.7
def pop(f=520):t=T(.13);return np.sin(2*np.pi*(f*t+f*1.4*t*t))*np.exp(-t*32)*np.minimum(1,t*600)
def whoosh(d=.62):
    t=T(d);n=rg.normal(size=len(t));e=np.sin(np.pi*np.clip(t/d,0,1)**.85)**3;return (bp(n,250,1400)*e+.5*bp(n,1800,7000)*e**2)
def bell(f,d=1.8):t=T(d);return sum(a*np.sin(2*np.pi*f*m*t)*np.exp(-t*k) for m,a,k in((1,1,2.6),(2.0,.4,4),(3.01,.22,6),(5.4,.1,11)))*.5
beat=.8;ch=[[50,57,62,65,69],[46,53,58,62,65],[41,53,57,60,65],[48,55,60,64,67]];hz=lambda m:440*2**((m-69)/12)
# pads: Dm Bb F C, one per 2 beats x2
for i in range(int(D/3.2)+1):
    c=ch[i%4];t=T(3.7);e=np.minimum(1,t/.5)*np.minimum(1,(3.7-t)/.5)
    for m in c[1:]:
        for dt,p in((-.12,-.6),(.0,0),(.11,.6)):
            f=hz(m)*2**(dt/12);x=sum(np.sin(2*np.pi*f*h*t+h)/h**1.7 for h in range(1,7));add(mus,i*3.2,x*e,.017,p)
    if i*3.2<22:
        for b in(0,1.2,1.6,2.8):
            tt=T(.55);f=hz(c[0]-12 if c[0]>45 else c[0]);add(mus,i*3.2+b,np.tanh(1.7*np.sin(2*np.pi*f*tt))*np.exp(-3.4*tt)*np.minimum(1,tt*200),.2)
    for q in range(8):  # plucks
        tt=T(.5);f=hz(c[1+[0,2,3,1,3,2,0,3][q]]+12);add(mus,i*3.2+q*.4,(np.sin(2*np.pi*f*tt)+.3*np.sin(4*np.pi*f*tt))*np.exp(-9*tt),.05*(1 if i else .6),.5*(-1)**q)
duck=np.ones(N)
t=0;i=0
while t<21.5:
    on=not(15.9<=t<16.7)
    if on:
        add(mus,t,kick(),.62);j=int(t*SR);L=int(.3*SR);duck[j:j+L]=np.minimum(duck[j:j+L],.45+.55*np.linspace(0,1,L)[:len(duck[j:j+L])])
        if i%2==1:add(mus,t,clap(),.3)
        for h in(.2,.4,.6):add(mus,t+h,hat(.03 if h!=.4 else .06),.09 if h!=.4 else .15,.3)
    t+=beat;i+=1
# sfx
for c in(3.2,6.4,9.6,13.6,16.8):add(fx,c-.33,whoosh(),.3)
add(fx,0,boom(),.5);add(fx,16.95,boom(),.8);add(fx,18.05,boom(),.55)
def ring(d):t=T(d);return sum(np.sin(2*np.pi*f*t)*a for f,a in((1180,.5),(1490,.45),(2960,.18),(4130,.08)))*(.55+.45*np.sign(np.sin(2*np.pi*21*t)))*np.minimum(1,t*80)*np.minimum(1,(d-t)*14)
add(fx,.25,ring(.42),.15);add(fx,1.56,ring(.68),.15);add(fx,3.0,ring(.2),.08)
def paper():t=T(.2);return bp(rg.normal(size=len(t)),900,8000)*np.exp(-t*32)*.8+np.sin(2*np.pi*(120*t-150*t*t))*np.exp(-t*30)*.9
for q,p in((1.15,-.4),(1.55,.3),(2.0,-.2),(7.35,-.5),(7.7,.4),(8.05,.4),(10.75,0)):add(fx,q+.13,paper(),.55,p)
for a_,d in((4.25,.05),(4.41,.06),(4.56,1.7)):
    tt=T(d);add(fx,a_,(np.tanh(4*np.sin(2*np.pi*100*tt))*(.25+.75*np.exp(-tt*5))*.4+bp(rg.normal(size=len(tt)),3000,9000)*np.exp(-tt*45)*.6)*np.minimum(1,(d-tt)*8),.16)
add(fx,7.5,whoosh(.5),.3)
for q in(9.75,10.15,10.7):add(fx,q,tick(1500,.05),.5)
add(fx,11.15,pop(430),.5,-.4);add(fx,11.95,pop(560),.5,.4);add(fx,12.0,bell(hz(81),1.4),.16)
t=T(.25);add(fx,14.55,np.sin(2*np.pi*(80*t+30*np.exp(-20*t)))*np.exp(-t*16)+bp(rg.normal(size=len(t)),1500,6000)*np.exp(-t*90)*.6,.9)
for k in range(4):add(fx,15.02+k*.27,tick(1700+k*260,.05),.3);add(fx,15.02+k*.27,bell(hz((74,77,81,86)[k]),.8),.12)
add(fx,19.3,whoosh(.5),.25)
for k,f in enumerate((69,74,81)):add(fx,19.8+k*.12,bell(hz(f),2.2),.15)
ir=T(1.6);IR=np.stack([rg.normal(size=len(ir))*np.exp(-ir*3.6) for _ in(0,1)],1);IR/=np.sqrt((IR**2).sum(0))
wet=lambda b,g:b+g*np.stack([bp(fftconvolve(b[:,k],IR[:,k])[:N],250,7000) for k in(0,1)],1)
mix=wet(mus*duck[:,None],.18)*.95+wet(fx,.28);n=int(D*SR);mix=mix[:n];f=int(.9*SR);mix[-f:]*=np.linspace(1,0,f)[:,None]**1.5
mix=np.tanh(mix/np.percentile(abs(mix),99.9)*1.05)*.89;wavfile.write('a.wav',SR,(mix*32767).astype('int16'))
