from t1 import *
import numpy as np,struct,json
temiz();n=sys.argv[-1];t0=time.time();import ev,kapi,esya
if n=='kapi':L=nesne(kapi.kapi())
elif n=='ev2':R.seed(99);L=nesne(ev.ev())
else:
    L=nesne(ev.ev())+nesne(esya.esyalar())+nesne(esya.kagni(),(-5.6,-6.2,0),1.75)
    for i,(x,y,r) in enumerate(((.8,-5.3,2.4),(1.6,-5.0,.4),(-1.8,-5.5,1.0),(3.1,-4.9,4))):R.seed(i);L+=nesne(esya.tavuk(((.6,.28,.1),(.7,.64,.54),(.25,.12,.06),(.55,.2,.06))[i],i==3),(x,y,0),r)
# zemin gölgesi ızgarası
X,Y,s=((-14,14),(-6,6),.33) if n=='kapi' else ((-10,10.5),(-9.5,6),.22)
nx,ny=int((X[1]-X[0])/s),int((Y[1]-Y[0])/s);v=[(X[0]+(X[1]-X[0])*i/nx,Y[0]+(Y[1]-Y[0])*j/ny,0) for j in range(ny+1) for i in range(nx+1)];f=[(j*(nx+1)+i,j*(nx+1)+i+1,(j+1)*(nx+1)+i+1,(j+1)*(nx+1)+i) for j in range(ny) for i in range(nx)]
me=bpy.data.meshes.new('yer');me.from_pydata(v,[],f);me.uv_layers.new(name='UV0');c=me.color_attributes.new('Col','FLOAT_COLOR','CORNER');c.data.foreach_set('color',np.ones(len(me.loops)*4,'f'));o=bpy.data.objects.new('yer',me);bpy.context.collection.objects.link(o);o['mt']='yer';me.materials.append(malz('duz'));L.append(o)
sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=40;w=bpy.data.worlds.new('w');sc.world=w;w.light_settings.distance=2.6;sc.render.bake.target='VERTEX_COLORS'
for o in L:
    a=o.data.color_attributes.new('AO','FLOAT_COLOR','CORNER');o.data.color_attributes.active_color=a;o.select_set(True)
bpy.context.view_layer.objects.active=L[0];bpy.ops.object.bake(type='AO')
G={}
for o in L:
    me=o.data;me.calc_loop_triangles();N=len(me.loops);g=lambda a,k,d:(lambda q:(a.foreach_get(k,q),q.reshape(-1,d))[1])(np.empty(N*d,'f'))
    vi=np.empty(N,'i');me.loops.foreach_get('vertex_index',vi);P=np.empty(len(me.vertices)*3,'f');me.vertices.foreach_get('co',P);P=P.reshape(-1,3)[vi]
    nr=np.empty(N*3,'f');me.corner_normals.foreach_get('vector',nr);nr=nr.reshape(-1,3);M=np.array(o.matrix_world);P=P@M[:3,:3].T+M[:3,3];nr=nr@M[:3,:3].T
    uv=g(me.uv_layers['UV0'].data,'uv',2);co=g(me.color_attributes['Col'].data,'color',4)[:,:3];ao=g(me.color_attributes['AO'].data,'color',4)[:,:1]
    tr=np.empty(len(me.loop_triangles)*3,'i');me.loop_triangles.foreach_get('loops',tr);ao=np.clip(ao,0,1)
    if o['mt']=='yer':
        co=np.repeat(1-ao,3,1);k=(co[tr].reshape(-1,3,3).max((1,2))>.04);tr=tr.reshape(-1,3)[k].ravel()
    else:
        a=ao**1.25;a=.16+.84*a
        if o['mt'] in('yaprak','ot'):a=.35+.65*ao
        co=co*np.concatenate([a**.88,a,a**1.1],1) # gölge hafif sıcak
    E=G.setdefault(o['mt'],[]);E.append((P[tr],nr[tr],uv[tr],co[tr]))
H={};buf=b''
for k,E in G.items():
    P,nr,uv,co=(np.concatenate([e[i] for e in E]) for i in range(4));P=np.stack([P[:,0],P[:,2],-P[:,1]],1);nr=np.stack([nr[:,0],nr[:,2],-nr[:,1]],1)
    lo,hi=P.min(0),P.max(0);sp=np.maximum(hi-lo,1e-4);q=np.round((P-lo)/sp*65535).astype('u2');uo=np.floor(uv.min(0));us=float(max(1,(uv-uo).max()));u=np.round((uv-uo)/us*65535).astype('u2')
    nn=np.round(np.clip(nr,-1,1)*127).astype('i1');cc=np.round(np.clip(co/2,0,1)**.5*255).astype('u1')
    A=np.zeros(len(P),dtype=[('p','u2',4),('u','u2',2),('n','i1',4),('c','u1',4)]);A['p'][:,:3]=q;A['u']=u;A['n'][:,:3]=nn;A['c'][:,:3]=cc;A['c'][:,3]=255
    U,ix=np.unique(A,return_inverse=True);ix=ix.astype('u4').ravel();b0=len(buf);buf+=U.tobytes();i0=len(buf);buf+=ix.tobytes()
    H[k]=dict(v=b0,n=len(U),i=i0,m=len(ix),lo=lo.tolist(),sp=sp.tolist(),uo=uo.tolist(),us=us)
h=json.dumps(H).encode();h+=b' '*(-len(h)%4);open(B+n+'.bin','wb').write(struct.pack('<I',len(h))+h+buf)
print(n,{k:(v['n'],v['m']//3) for k,v in H.items()},len(buf)/1e6,'MB',round(time.time()-t0,1),'s')
