import gzip,pickle,json,struct,glob,os
B='/tmp/claude-0/s/580415050565/scratchpad/bl/';H={};buf=bytearray()
for f in sorted(glob.glob(B+'pk_*.pkl')):
    ad=os.path.basename(f)[3:-4];H[ad]=[]
    for q in pickle.load(open(f,'rb')):
        e={}
        for k,v in q.items():
            a=len(buf);buf+=v['U'];i=len(buf);buf+=v['I'];buf+=b'\0'*(-len(buf)%4);e[k]=[a,v['n'],i,v['m'],v['lo'],v['sp'],v['uo'],v['us']]
        H[ad].append(e)
h=json.dumps(H,separators=(',',':')).encode();h+=b' '*(-len(h)%4);open('/home/user/otag/assets/yapi.bin','wb').write(gzip.compress(struct.pack('<I',len(h))+h+buf,9,mtime=0));print(len(buf)/1e6,'MB')
