import sys,time,os,resource; sys.path.insert(0,'py'); from saetze import SAETZE; import soundfile as sf, torch, numpy as np
torch.set_num_threads(4); from qwen_tts import Qwen3TTSModel
ref,name,N,fmt=sys.argv[1],sys.argv[2],int(sys.argv[3]),sys.argv[4]; i0=int(os.path.basename(ref)[:2])
m=Qwen3TTSModel.from_pretrained('m-qbase',device_map='cpu',dtype=torch.bfloat16,attn_implementation='sdpa')
st=m.model.speech_tokenizer; p=m.create_voice_clone_prompt(ref_audio=ref,ref_text=SAETZE[i0],x_vector_only_mode=False); R=p[0].ref_code.shape[0]; print('Vorlage Bilder',R,'Decoder',next(st.model.parameters()).dtype,flush=True)
if fmt=='f32': st.model.float()
o=st.decode; KON=12
def dec(l):
    q=time.time(); W=[]
    for x in l:
        c=x['audio_codes'][R-KON:]; w,sr=o([{'audio_codes':c}]); w=w[0]; W.append(np.concatenate([np.zeros(int(round(len(w)*(R-KON)/len(c))),np.float32),w]))
    print('Dekodieren %.1fs'%(time.time()-q),flush=True); return W,sr
st.decode=dec; L=list(range(N)); torch.manual_seed(5); d=f'aus/qwen/{name}'; os.makedirs(d,exist_ok=True); t0=time.time()
w,sr=m.generate_voice_clone(text=[SAETZE[i] for i in L],language=['German']*N,voice_clone_prompt=p*N,non_streaming_mode=True,max_new_tokens=160)
t=time.time()-t0; a=sum(len(x) for x in w)/sr; [sf.write(f'{d}/{i:02d}.wav',x,sr) for i,x in zip(L,w)]
print(name,fmt,'Stapel',N,'Ton %.1f Zeit %.1f RTF %.2f'%(a,t,t/a),'Spitze %.1f GB'%(resource.getrusage(resource.RUSAGE_SELF).ru_maxrss/1e6),flush=True)
