# node grubu: paket.py ad,ad  -> parca_<ad>.pkl
from t1 import *
import numpy as np,pickle,yapi as Q
YAP={'ev0':lambda:Q.E_.ev(1,1),'ev1':lambda:Q.E_.ev(0,1),'dukkan0':lambda:Q.dukkan(0),'dukkan1':lambda:Q.dukkan(1),'kulube':Q.kulube,'rev0':lambda:Q.rev(1,1),'rev1':lambda:Q.rev(2,0),'rev2':lambda:Q.rev(1,0),'yurt':Q.yurt,'kapi':Q.K_.kapi}
BIR={'duz':'renk','kumas':'renk','ot':'renk','yaprak':'renk','alev':'renk'}
import bina
YAP.update(bina.Bn);YENI=set(bina.Bn);UZUN=('surd','rsurd','osur','surk','rsurk','mkol')
def bak(ad,d):
    AY.kb=ad in YENI;temiz();MT.clear();AY.d=d;R.seed(sum(map(ord,ad)));y=YAP[ad]() if ad in YAP else Q.pk(ad);L=nesne(y);al=[v for g in y.m.values() for v in g['v']];X=(min(v.x for v in al),max(v.x for v in al));Y_=(min(v.y for v in al),max(v.y for v in al))
    if ad.startswith('ev'):
        pass
    if not d and not ad.startswith('tavuk') and ad!='p_cam' and not ad.startswith(UZUN):
        s=.3 if ad!='kapi' and ad not in YENI else .5;X=(X[0]-1,X[1]+1);Y_=(Y_[0]-1,Y_[1]+1);nx,ny=int((X[1]-X[0])/s),int((Y_[1]-Y_[0])/s)
        v=[(X[0]+(X[1]-X[0])*i/nx,Y_[0]+(Y_[1]-Y_[0])*j/ny,0) for j in range(ny+1) for i in range(nx+1)];f=[(j*(nx+1)+i,j*(nx+1)+i+1,(j+1)*(nx+1)+i+1,(j+1)*(nx+1)+i) for j in range(ny) for i in range(nx)]
        me=bpy.data.meshes.new('yer');me.from_pydata(v,[],f);me.uv_layers.new(name='UV0');c=me.color_attributes.new('Col','FLOAT_COLOR','CORNER');c.data.foreach_set('color',np.ones(len(me.loops)*4,'f'));o=bpy.data.objects.new('yer',me);bpy.context.collection.objects.link(o);o['mt']='yer';me.materials.append(malz('duz'));L.append(o)
    else:
        bpy.ops.mesh.primitive_plane_add(size=60)
    sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=36;w=bpy.data.worlds.new('w');sc.world=w;w.light_settings.distance=2.2;sc.render.bake.target='VERTEX_COLORS';bpy.ops.object.select_all(action='DESELECT')
    for o in L:
        if not o.data.materials:o.data.materials.append(malz('duz'))
        a=o.data.color_attributes.new('AO','FLOAT_COLOR','CORNER');o.data.color_attributes.active_color=a;o.select_set(True)
    bpy.context.view_layer.objects.active=L[0];bpy.ops.object.bake(type='AO');G={}
    for o in L:
        me=o.data;me.calc_loop_triangles();N=len(me.loops);g=lambda a,k,d:(lambda q:(a.foreach_get(k,q),q.reshape(-1,d))[1])(np.empty(N*d,'f'))
        vi=np.empty(N,'i');me.loops.foreach_get('vertex_index',vi);P=np.empty(len(me.vertices)*3,'f');me.vertices.foreach_get('co',P);P=P.reshape(-1,3)[vi];nr=np.empty(N*3,'f');me.corner_normals.foreach_get('vector',nr);nr=nr.reshape(-1,3)
        uv=g(me.uv_layers['UV0'].data,'uv',2);co=g(me.color_attributes['Col'].data,'color',4)[:,:3];ao=np.clip(g(me.color_attributes['AO'].data,'color',4)[:,:1],0,1);tr=np.empty(len(me.loop_triangles)*3,'i');me.loop_triangles.foreach_get('loops',tr);mt=o['mt']
        if mt=='yer':co=np.repeat(1-ao,3,1);k=(co[tr].reshape(-1,3,3).max((1,2))>.05);tr=tr.reshape(-1,3)[k].ravel()
        elif mt!='alev':
            a=ao**1.2;a=.2+.8*a
            if mt in('yaprak','ot'):a=.4+.6*ao
            if d:a=.3+.7*ao
            co=co*np.concatenate([a**.88,a,a**1.1],1)
        G.setdefault(BIR.get(mt,mt),[]).append((P[tr],nr[tr],uv[tr],co[tr]))
    out={}
    for k,E in G.items():
        P,nr,uv,co=(np.concatenate([e[i] for e in E]) for i in range(4))
        if not len(P):continue
        P=np.stack([P[:,0],P[:,2],-P[:,1]],1);nr=np.stack([nr[:,0],nr[:,2],-nr[:,1]],1);lo,hi=P.min(0),P.max(0);sp=np.maximum(hi-lo,1e-4);q=np.round((P-lo)/sp*65535).astype('u2')
        if k in('renk','yer','sancak'):uv=uv*0
        uo=np.floor(uv.min(0));us=float(max(1,(uv-uo).max()));u=np.round((uv-uo)/us*65535).astype('u2');nn=np.round(np.clip(nr,-1,1)*15).astype('i1')*8;cc=np.round(np.clip(co/2,0,1)**.5*85).astype('u1')*3
        A=np.zeros(len(P),dtype=[('p','u2',4),('u','u2',2),('n','i1',4),('c','u1',4)]);A['p'][:,:3]=q;A['u']=u;A['n'][:,:3]=nn;A['c'][:,:3]=cc;A['c'][:,3]=255;U,ix=np.unique(A,return_inverse=True);out[k]=dict(U=U.tobytes(),I=ix.ravel().astype('u2' if len(U)<65536 else 'u4').tobytes(),n=len(U),m=ix.size,lo=lo.round(4).tolist(),sp=sp.round(5).tolist(),uo=uo.tolist(),us=round(us,5))
    return out
for ad in sys.argv[-1].split(','):
    r=[bak(ad,0),bak(ad,1)];pickle.dump(r,open(B+'pk_'+ad+'.pkl','wb'));print(ad,[{k:v['m']//3 for k,v in q.items()} for q in r],[round(sum(len(v['U'])+len(v['I']) for v in q.values())/1e3) for q in r],'KB')
