"""Makes the app sounds in public/sounds. Run: python3 scripts/sounds/make_sounds.py (needs numpy and ffmpeg)."""
import os, subprocess
import numpy as np, wave, math
SR=44100
OUT=os.path.join(os.path.dirname(__file__), "..", "..", "public", "sounds")
rng=np.random.default_rng(7)
def t(d): return np.arange(int(SR*d))/SR
def env(n, a=0.003, d=0.2):
    x=np.arange(n)/SR
    e=np.exp(-x/d)
    if a>0: e*=np.minimum(1,x/a)
    return e
def marimba(f, d=0.35, vol=1.0):
    x=t(d); n=len(x)
    s=(np.sin(2*np.pi*f*x)*env(n,0.002,d/3.5)
       +0.35*np.sin(2*np.pi*f*4*x)*env(n,0.001,d/14)
       +0.12*np.sin(2*np.pi*f*10*x)*env(n,0.0005,d/40))
    return s*vol
def bell(f, d=1.0, vol=1.0):
    x=t(d); n=len(x)
    s=0
    for r,a,dd in [(1,1,d/3),(2.76,0.4,d/6),(5.4,0.2,d/12),(2,0.25,d/4)]:
        s=s+a*np.sin(2*np.pi*f*r*x)*env(n,0.004,dd)
    return s*vol
def bubble(f0,f1,d=0.07,vol=1.0):
    x=t(d); n=len(x)
    f=f0*(f1/f0)**(x/d)
    ph=2*np.pi*np.cumsum(f)/SR
    return np.sin(ph)*np.sin(np.pi*x/d)**1.5*vol
def bandpass_sweep(sig, fcs, q=2.0):
    # biquad bandpass with per-sample centre frequency
    y=np.zeros_like(sig); x1=x2=y1=y2=0.0
    for i in range(len(sig)):
        w0=2*np.pi*fcs[i]/SR; al=np.sin(w0)/(2*q); c=np.cos(w0)
        b0=al; b2=-al; a0=1+al; a1=-2*c; a2=1-al
        xi=sig[i]
        yi=(b0*xi+b2*x2-a1*y1-a2*y2)/a0
        x2=x1;x1=xi;y2=y1;y1=yi;y[i]=yi
    return y
def lowpass(sig, fc):
    a=np.exp(-2*np.pi*fc/SR); y=np.zeros_like(sig); p=0.0
    for i,v in enumerate(sig): p=(1-a)*v+a*p; y[i]=p
    return y
def whoosh(d, f0, fpk, f1, q=1.6, vol=1.0):
    n=int(SR*d); x=np.arange(n)/n
    fc=np.where(x<0.6, f0*(fpk/f0)**(x/0.6), fpk*(f1/fpk)**((x-0.6)/0.4))
    s=bandpass_sweep(rng.standard_normal(n), fc, q)
    e=np.sin(np.pi*x)**1.2
    return s*e*vol
def kick(d=0.25,vol=1.0):
    x=t(d); n=len(x); f=50+90*np.exp(-x/0.04)
    return np.sin(2*np.pi*np.cumsum(f)/SR)*env(n,0.001,0.09)*vol
def mix(parts, total):
    out=np.zeros(int(SR*total))
    for at,s in parts:
        i=int(SR*at); s=s[:len(out)-i]; out[i:i+len(s)]+=s
    return out
# Loudness of each sound (RMS of its audible part, in dBFS). Small taps are
# quiet, feedback a bit louder, celebrations loudest, and none of them loud:
# they play on a phone, often next to music.
LEVELS={"select":-36,"tick":-37,"correct":-31,"wrong":-33,"complete":-30,"unlock":-31,"milestone":-30,"shark":-42}
# Founder's request (2026-11-13): everything 5% louder than the balance above
# (+0.7 dB, about 5% louder to the ear). The shark tap stays its own, softer level.
LOUDER=0.7
for k in LEVELS:
    if k!="shark": LEVELS[k]+=LOUDER

def write(name, s, peak=None):
    s=s/np.max(np.abs(s))
    loud=s[np.abs(s)>0.05]
    rms=np.sqrt(np.mean(loud**2))
    s=s*(10**(LEVELS[name]/20)/rms)
    s=np.clip(s,-0.9,0.9)
    name = os.path.join(OUT, name)
    fade=int(SR*0.01); s[-fade:]*=np.linspace(1,0,fade)
    with wave.open(name+".wav","wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((s*32767).astype(np.int16).tobytes())
N=lambda m: 440*2**((m-69)/12)  # midi -> Hz
D5,Fs5,A5,D6,Fs6,A6,E6,G5,D4,A3,Cs6=[N(m) for m in (74,78,81,86,90,93,88,79,62,57,85)]

write("select", mix([(0,bubble(420,780,0.045,1.0)),(0.004,marimba(G5,0.12,0.35))],0.16))
write("tick", mix([(0,marimba(A5*2,0.09,0.6)),(0,bubble(900,1700,0.035,0.5))],0.12), 0.45)
write("correct", mix([(0,bubble(500,1500,0.06,0.7)),(0.03,marimba(A5,0.3)),(0.11,marimba(E6,0.45))],0.6), 0.6)
write("wrong", lowpass(mix([(0,marimba(D4,0.3)),(0.13,marimba(A3,0.45))],0.6),1800), 0.45)
write("complete", mix([(0,whoosh(0.28,500,2600,900,1.8,0.35)),(0.18,marimba(D5,0.4)),(0.27,marimba(A5,0.4)),(0.36,marimba(D6,0.7)),(0.36,bell(D6,0.9,0.25)),(0.62,bubble(700,1600,0.05,0.35))],1.2), 0.65)
write("unlock", mix([(0,whoosh(0.5,300,3500,2200,2.2,0.5)),(0.42,bell(D6,1.3,0.7)),(0.46,bell(Fs6,1.2,0.5)),(0.50,bell(A6,1.1,0.45)),(0.42,marimba(D5,0.5,0.6))],1.8), 0.65)
write("milestone", mix([(0,kick(0.3,0.9)),(0.02,whoosh(0.35,400,3000,1200,1.8,0.3)),(0.12,marimba(D5,0.4)),(0.21,marimba(Fs5,0.4)),(0.30,marimba(A5,0.4)),(0.39,marimba(D6,0.8)),(0.39,bell(D6,1.4,0.45)),(0.45,bell(A6,1.2,0.3)),(0.8,bubble(600,1500,0.05,0.3)),(0.9,bubble(800,1900,0.04,0.25))],2.0), 0.7)
# Tapping the shark: a soft, low "bloop-bloop" (two water bubbles), no hiss.
write("shark", lowpass(mix([(0,bubble(260,520,0.07,1.0)),(0.075,bubble(340,700,0.06,0.7)),(0.075,marimba(D5,0.16,0.12))],0.22),1400))

for f in os.listdir(OUT):
    if f.endswith(".wav"):
        wav = os.path.join(OUT, f)
        subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", wav, "-ac", "1", "-codec:a", "libmp3lame", "-b:a", "96k", wav[:-4] + ".mp3"], check=True)
        os.remove(wav)
