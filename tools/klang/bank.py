# Baut die Klangpakete assets/ton/<paket>.mp3 + .json aus CC0-Aufnahmen (VCSL, VSCO 2 CE, Kenney Interface Sounds).
# python3 -I tools/klang/bank.py [paket …]   Quellen: teilweise Klone von sgossner/VCSL, sgossner/VSCO-2-CE und calinou/kenney-interface-sounds; Ordner in KLANGQUELLEN, sonst tmp/klangquellen
import subprocess, io, sys, json, re, os, numpy as np
from scipy.io import wavfile
from scipy.signal import resample_poly, butter, sosfilt
W=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); SR=44100
import os as _os; _Q=_os.environ.get('KLANGQUELLEN') or _os.path.join(_os.path.dirname(_os.path.abspath(__file__)),'../../tmp/klangquellen'); V,O,K=_Q+'/vcsl',_Q+'/vsco-2-ce',_Q+'/kenney-interface-sounds'
LISTE={r:subprocess.run(['git','-C',r,'ls-tree','-r','--name-only','-z','HEAD'],capture_output=True).stdout.decode().split('\0') for r in (V,O,K)}
CACHE=W+'/tmp/klangquelle'; os.makedirs(CACHE,exist_ok=True)
def hol(r,teil):
    l=[x for x in LISTE[r] if x.endswith(teil)]
    if not l: raise SystemExit('fehlt: '+teil)
    z=CACHE+'/'+re.sub(r'[^\w#.-]','_',l[0])
    if not os.path.exists(z): open(z,'wb').write(subprocess.run(['git','-C',r,'show','HEAD:'+l[0]],capture_output=True,check=True).stdout)
    p=subprocess.run(['ffmpeg','-v','error','-i',z,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(p,np.float32).astype(float)
PC={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def tonhoehe(x,name):
    m=re.search(r'_([A-G])(#?)(-?\d)(?:[_.])',name) or re.search(r'([A-G])(#?)(-?\d)',name); pc=(PC[m[1]]+(1 if m[2] else 0))%12
    a=int(.06*SR); y=x[a:a+int(.35*SR)]; y=y-y.mean(); n=len(y); F=np.fft.rfft(y*np.hanning(n),4*n); r=np.fft.irfft(np.abs(F)**2)[:n]; w=np.fft.irfft(np.abs(np.fft.rfft(np.hanning(n),4*n))**2)[:n]; r=r/np.maximum(w,w[0]*1e-3); r/=r[0]
    k=[]
    for okt in range(0,10):
        mi=pc+12*okt+12
        if not 24<=mi<=108: continue
        f=440*2**((mi-69)/12); l=SR/f; lo,hi=int(l*.96),int(l*1.04)+2
        if hi>=n//2 or lo<8: 
            if lo<8: continue
            continue
        j=lo+int(np.argmax(r[lo:hi])); d=0
        if 0<j<n-1: q=r[j-1]-2*r[j]+r[j+1]; d=float(np.clip(.5*(r[j-1]-r[j+1])/q,-.6,.6)) if q<0 else 0
        if j<=lo or j>=hi-1: continue
        k.append((mi,r[j],69+12*np.log2(SR/(j+d)/440)))
    if not k: return (0,pc+12*int(m[3])+12,0)
    mx=max(q[1] for q in k); best=[q for q in k if q[1]>=.9*mx][-1]
    # Oktavprobe im Spektrum: liegt unter dem Kandidaten deutliche Energie, gilt die tiefere Oktave
    S=np.abs(F); fr=np.fft.rfftfreq(4*n,1/SR); e=lambda f:S[(fr>f*.97)&(fr<f*1.03)].max(initial=0)
    while best[0]>35:
        f=440*2**((best[2]-69)/12)/2
        if e(f)>.12*S.max() or e(3*f)>.12*S.max():
            t=[q for q in k if q[0]==best[0]-12]
            if not t: break
            best=t[0]
        else: break
    # Feinstimmung am stärksten Punkt des Grundtons
    f=440*2**((best[0]-69)/12); I=np.where((fr>f*.965)&(fr<f*1.036))[0]; i=I[int(np.argmax(S[I]))]
    if S[i]>.15*S.max() and I[0]<i<I[-1]:
        a,b,c=np.log(S[i-1:i+2]+1e-12); q=a-2*b+c; best=(best[0],best[1],69+12*np.log2((fr[i]+(.5*(a-c)/q if q<0 else 0)*fr[1])/440))
    nom=pc+12*int(m[3])+12
    return (best[0]-nom)//12, nom, best[2]-best[0]
def schnitt(x,dauer,aus=.12,vor=.004,hp=None):
    if hp: x=sosfilt(butter(2,hp,'hp',fs=SR,output='sos'),x)
    p=np.abs(x).max(); i=int(np.argmax(np.abs(x)>p*.02)); i=max(0,i-int(vor*SR)); y=x[i:i+int(dauer*SR)].copy(); f=int(vor*SR); y[:f]*=np.linspace(0,1,f)
    a=min(len(y),int(aus*SR)); y[-a:]*=np.cos(np.linspace(0,np.pi/2,a))**2; return y
def laut(y,ziel,fenster=.35): 
    n=int(fenster*SR); r=np.sqrt((y[:n]**2).mean()); y=y*ziel/max(r,1e-6); p=np.abs(y).max(); return y*min(1,.89/p)
J=lambda *n:[f'JHPiano_NoSus_Close_{x}_vl2_rr1.wav' for x in n]
H=lambda *n:[f'Strings/Harp/KSHarp_{x}_mf.wav' for x in n]
def reihe(r,muster,noten,dauer,**k): return dict(r=r,q=[muster.replace('*',x) for x in noten.split()],d=dauer,**k)
INSTR={
 'musik':{
  'klavier':reihe(V,'JHPiano_NoSus_Close_*_vl2_rr1.wav','C2 G#2 D3 G#3 C4 E4 G#4 C5 E5 A#5 D6 G#6',2.6,z=.11,aus=.5),
  'harfe':reihe(O,'Harp/KSHarp_*_mf.wav','D2 A2 E3 B3 F4 C5 G5 D6 A6',2.4,z=.12,aus=.6),
  'marimba':reihe(V,'Marimba_hit_Outrigger_*_med_01.wav','C2 G2 B2 F3 C4 G4 B4 F5 C6',1.1,z=.13,aus=.3),
  'glocken':reihe(V,'Glockenspiel/glock_medium_*_01.wav','G4 C5 G5 C6 G6 C7',1.9,z=.09,aus=.6),
  'vibraphon':reihe(V,'Vibes_soft_*_v2_rr1_Main.wav','F2 C3 G3 D4 A4 E5',2.6,z=.11,aus=.6),
  'zupf':reihe(O,'Violin Section/Pizz/*','',.8,z=.13,aus=.2,such=(O,'Strings/Violin Section/Pizz',7)),
  'cellozupf':reihe(O,'Cello Section/pizzT/pizzT_*_v1_RR1.wav','C1 G1 D2 A2 E3 B3',.95,z=.14,aus=.25),
  'streicher':reihe(O,'Violin Section/susVib/VlnEns_susVib_*_v1.wav','G2 B2 D3 F#3 A3 C4 E4 G4 B4 D5',3.8,z=.09,aus=.5,vor=.05),
  'celli':dict(r=O,such=(O,'Strings/Cello Section/susvib',6),q=[],d=3.8,z=.1,aus=.5,vor=.05),
  'querfloete':reihe(O,'Flute/susvib/LDFlute_susvib_*_v1_1.wav','C3 E3 A3 C4 E4 A4 C5 E5 A5',2.8,z=.1,aus=.3,vor=.02),
  'klarinette':reihe(O,'Clarinet/susLong/DCClar_susLong_*_v1_rr1_sum.wav','F2 A#2 D3 A#3 D4 A#4',2.4,z=.1,aus=.3,vor=.02),
  'horn':reihe(O,'F Horn/sus/MOHorn_sus_*_v1_1.wav','C1 G1 D2 A2 C3 D4 F4',3.0,z=.11,aus=.5,vor=.03),
  'bass':dict(r=O,such=(O,'Strings/Solo Contrabass/Pizz',6),q=[],d=1.3,z=.17,aus=.4),
 },
 'schule':{
  'geige':reihe(O,'Solo Violin/Arco Vib/LLVln_ArcoVib_*_f.wav','G3 C4 E4 A4 C5 G5 C6',2.6,z=.11,aus=.3,vor=.03),
  'trompete':reihe(O,'Trumpet/susvib/Sum_SHTrumpet_susvib_*_v2_rr1.wav','C3 F3 A#3 D4 F4 A4 C5',2.2,z=.12,aus=.25,vor=.02),
  'floete':reihe(V,'SopRecorder_Sus_*_rr1_Main.wav','C4 E4 G#4 C5 E5 G5 C6',2.2,z=.1,aus=.2,vor=.02),
  'orgel':reihe(V,'Rode_Man3Open_*.wav','C2 A2 F#3 C4 A4 F#5',2.6,z=.1,aus=.25,vor=.03),
  'xylophon':reihe(V,'Xylo_Medium_*_ff_01_far.wav','G3 C4 G4 C5 G5 C6 G6',.9,z=.12,aus=.25),
 }}
def finde(r,ordner,n):
    l=sorted({x for x in LISTE[r] if x.startswith(ordner) and re.search(r'v1.*(rr1|RR1)|_v1\.wav|v1_1|_rr1_v1',x)}) or sorted(x for x in LISTE[r] if x.startswith(ordner) and x.endswith('.wav'))
    return l
SCHLAG={'schlag':{
 'grosse-trommel':(O,'BDrumNewhit_v3_rr1_Sum.wav',1.0,.16),'trommel':(O,'Snare2-HitSN_v3_rr1_Sum.wav',.5,.13),'trommel-leise':(O,'Snare2-taps_v3_rr1_Sum.wav',.35,.1),'wirbel':(O,'Snare2-rollSN_v3_rr1_Sum.wav',1.8,.1),
 'pauke':(O,'Timpani2_Hit_v3_rr1_Sum.wav',1.8,.16),'pauke-hoch':(O,'Timpani4_Hit_v3_rr1_Sum.wav',1.6,.16),'triangel':(O,'Triangle3-HitFM_v2_rr1_Sum.wav',1.8,.07),
 'schellen':(V,'Sleighbells_Hit_rr1_Mid.wav',.7,.09),'schellen2':(V,'Sleighbells_Hit_rr2_Mid.wav',.7,.09),'schellen-lang':(V,'sleighbell1_shake1.wav',1.6,.09),
 'tamburin':(V,'Tamb1_Hit_v1_rr1_Mid.wav',.6,.1),'rassel':(V,'Mid_ShakerHighFaster_Down_rr1.wav',.25,.09),'klatschen':(V,'Clap_rr1.wav',.5,.12),'klatschen2':(V,'Clap_rr3.wav',.5,.12),
 'klanghoelzer':(V,'Claves1_Hit_v2_rr1_Mid.wav',.35,.1),'holzblock':(V,'wood_click_f_rr2.wav',.3,.11),'fingerbecken':(V,'Fing_Cymb.wav',2.0,.06),'becken':(V,'susCymb1_hit_stick_mp1.wav',2.4,.08),'beckenwelle':(V,'susCymb1_cresc_1.5s.wav',2.6,.1),
 'windspiel-auf':(V,'windchimes_asc1.wav',2.6,.07),'windspiel-ab':(V,'windchimes_desc1.wav',2.6,.07),'glockenbaum':(V,'BellTree_Stroke_1_Mid.wav',2.6,.08),
 'gong':(V,'Gong 1/*',4.0,.13),'ratsche':(V,'Ratchet1_Crank_rr1_Mid.wav',.8,.1),'flexaton':(V,'flexatone1.wav',1.2,.09),'zugpfeife':(V,'Main_TrainLow_Double-001.wav',2.0,.1),'glasharfe':(V,'glass3_A#4_Slow_1_Main.wav',2.6,.09),
 'meer':(V,'OceanDrum_Sus_1_Mid.wav',9.0,.08),
 'glocken-lauf':(O,'glock_glisses/*',1.8,.09),
 },'tasten':{k:(K,f'{v}.wav',.6,.1) for k,v in dict(klick='click_003',klick2='click_002',auf='open_001',zu='close_001',tropfen='drop_002',tropfen2='drop_004',zupf='pluck_001',zupf2='pluck_002',glas='glass_002',glas2='glass_005',ja='confirmation_001',ja2='confirmation_002',schalter='switch_002',blaettern='scroll_002',waehlen='select_003',tick='tick_002',frage='question_002',hoch='maximize_006',runter='minimize_006',nein='error_004',bong='bong_001').items()}}
def schreibe(paket,teile,kbit):
    pos=0;out=[];ver={}
    for name,eintraege in teile.items():
        l=[]
        for (mi,y) in eintraege: l.append([round(mi,2) if mi is not None else None,round(pos/SR,4),round(len(y)/SR,3)]); out+= [y,np.zeros(int(.09*SR))]; pos+=len(y)+int(.09*SR)
        ver[name]=l
    x=np.concatenate(out); p=f'{W}/tmp/klangquelle/{paket}.wav'; wavfile.write(p,SR,(np.clip(x,-1,1)*32767).astype(np.int16))
    subprocess.run(['ffmpeg','-v','error','-y','-i',p,'-c:a','libmp3lame','-b:a',f'{kbit}k','-ac','1',f'{W}/assets/ton/{paket}.mp3'],check=True); e=np.abs(x[:int(.35*SR)]); o=float(np.argmax(e>=.1*e.max())/SR); json.dump({'o':round(o,4),'t':ver},open(f'{W}/assets/ton/{paket}.json','w'),separators=(',',':'))
    print(paket,f'{pos/SR:.0f} s',os.path.getsize(f'{W}/assets/ton/{paket}.mp3')//1000,'kB',{k:[q[0] for q in v] for k,v in ver.items()})
if __name__=='__main__':
    w=sys.argv[1:] or ['musik','schule','schlag','tasten']
    for paket in w:
        T={}
        if paket in INSTR:
            for n,i in INSTR[paket].items():
                q=i['q'] if not i.get('such') else finde(*i['such']); l=[]
                for d in q:
                    x=hol(i['r'],d); y=schnitt(x,i['d'],i['aus'],i.get('vor',.004)); l.append((tonhoehe(y,os.path.basename(d)),laut(y,i['z'])))
                o=[t[0][0] for t in l]; okt=max(set(o),key=o.count); print(n,'Oktave',okt,o.count(okt),'von',len(o),'Cent',[round(t[0][2]*100) for t in l]); l=sorted(((t[0][1]+12*okt+t[0][2],t[1],0) for t in l),key=lambda t:t[0])
                if i.get('such') and len(l)>i['such'][2]: s=i['such'][2]; l=[l[round(j*(len(l)-1)/(s-1))] for j in range(s)]
                T[n]=[(a,b) for a,b,_ in l]
        else:
            for n,(r,d,t,z) in SCHLAG[paket].items():
                if d.endswith('*'): c=sorted(x for x in LISTE[r] if d[:-1] in x and x.endswith('.wav')); d=c[len(c)//2]
                T[n]=[(None,laut(schnitt(hol(r,d),t,min(.4,t*.4)),z,min(.35,t)))]
        schreibe(paket,T,{'musik':80,'schule':72,'schlag':72,'tasten':64}[paket])
