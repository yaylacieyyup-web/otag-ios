import bpy,bmesh,math,random
from mathutils import Vector as V,Matrix,noise,Euler
B='/tmp/claude-0/s/580415050565/scratchpad/bl/'
R=random.Random(7);PI=math.pi
rr=R.uniform
class AY: d=0;kb=0
SC={'tas':2.6,'siva':3.2,'ahsap':1.5,'kumas':1,'duz':1,'kilim':1,'alev':1,'ot':1,'kir':2.2,'kece':1.6,'sancak':1}
class Y:
    """parça toplayıcı: her malzeme için köşe, yüz, uv, renk"""
    def __init__(s,ad): s.ad=ad;s.m={};s.M=Matrix()
    def g(s,mt): return s.m.setdefault(mt,{'v':[],'f':[],'uv':[],'c':[]})
    def yuz(s,mt,pts,uv,col,flip=False):
        g=s.g(mt);b=len(g['v']);P=[s.M@V(p) for p in pts]
        g['v']+=P;n=len(P);o=list(range(b,b+n))
        if flip:o.reverse();uv=list(reversed(uv));col=list(reversed(col)) if isinstance(col,list) else col
        g['f'].append(o);g['uv'].append(uv);g['c'].append(col if isinstance(col,list) else [col]*n)
    def mesh(s,mt,verts,faces,uvs,cols):
        g=s.g(mt);b=len(g['v']);g['v']+=[s.M@V(p) for p in verts]
        for i,f in enumerate(faces):
            g['f'].append([b+k for k in f]);g['uv'].append([uvs(verts[k],f) if callable(uvs) else uvs[k] for k in f]);g['c'].append([cols[k] if isinstance(cols,list) else cols for k in f])
    def box(s,mt,w,d,h,x=0,y=0,z=0,rot=None,c=(1,1,1),bv=.02,j=0,u=None,seg=1):
        """pahlı, hafif çarpık kutu; x,y merkez, z taban"""
        if AY.kb:bv=0
        if AY.d:
            bv=0
            if max(w,d,h)<.3:return
        bm=bmesh.new();bmesh.ops.create_cube(bm,size=1)
        for v in bm.verts:
            v.co=V((v.co.x*w+rr(-j,j),v.co.y*d+rr(-j,j),v.co.z*h+rr(-j,j)))
        if bv: bmesh.ops.bevel(bm,geom=bm.edges[:],offset=min(bv,min(w,d,h)*.3),segments=seg,affect='EDGES',profile=.6)
        T=Matrix.Translation(V((x,y,z+h/2)))@(Euler(rot).to_matrix().to_4x4() if rot else Matrix())
        k=SC[mt];ox,oy=rr(0,5),rr(0,5);L=max(range(3),key=lambda i:(w,d,h)[i])
        g=s.g(mt)
        for f in bm.faces:
            n=f.normal;a=max(range(3),key=lambda i:abs(n[i]));pts=[];uv=[]
            for q in f.verts:
                p=q.co;pts.append(T@p)
                e=[i for i in range(3) if i!=a]
                if mt=='ahsap':
                    # damar uzun kenar boyunca (doku v yönü)
                    lg=L if L in e else e[1];sh=[i for i in e if i!=lg][0];uv.append((p[sh]/k+ox,p[lg]/k+oy))
                else: uv.append((p[e[0]]/k+ox,p[e[1]]/k+oy))
            s.yuz(mt,pts,uv,c)
        bm.free()
    def cyl(s,mt,r0,r1,h,x=0,y=0,z=0,n=10,rot=None,c=(1,1,1),cap=1,wob=0,ring=1):
        T=Matrix.Translation(V((x,y,z)))@(Euler(rot).to_matrix().to_4x4() if rot else Matrix());k=SC[mt];ox=rr(0,5)
        if AY.d:
            if h<.2 and max(r0,r1)<.15:return
            n=max(4,n//2)
        w=[1+rr(-wob,wob) for _ in range(n)];P=lambda i,t:T@V((math.cos(i/n*2*PI)*(r0+(r1-r0)*t)*w[i%n],math.sin(i/n*2*PI)*(r0+(r1-r0)*t)*w[i%n],h*t))
        per=max(1,round(2*PI*max(r0,r1)/k*2)/2)
        for q in range(ring):
            for i in range(n):
                a,b=q/ring,(q+1)/ring
                s.yuz(mt,[P(i,a),P(i+1,a),P(i+1,b),P(i,b)],[(i/n*per+ox,h*a/k),((i+1)/n*per+ox,h*a/k),((i+1)/n*per+ox,h*b/k),(i/n*per+ox,h*b/k)],c)
        if cap:
            for t in(0,1):
                pt=[P(i,t) for i in range(n)];uv=[(math.cos(i/n*2*PI)*r1/k+.5,math.sin(i/n*2*PI)*r1/k+.5) for i in range(n)]
                s.yuz(mt,pt,uv,tuple(min(1.6,q*1.15) for q in c),flip=t==0)
    def cubuk(s,mt,a,b,r,n=6,c=(1,1,1),r1=None):
        a,b=V(a),V(b);d=b-a
        if AY.d and (r<.028 or d.length<.35):return
        q=d.to_track_quat('Z','Y').to_euler();s.cyl(mt,r,r1 if r1 is not None else r,d.length,*a,n=n,rot=q,c=c)
    def kiris(s,a,b,w,d,c=(1,1,1),j=.008,mt='ahsap'):
        a,b=V(a),V(b);m=(a+b)/2;q=(b-a).to_track_quat('Z','Y').to_euler();h=(b-a).length;s.box(mt,w,d,h,m.x,m.y,m.z-h/2,rot=q,c=c,bv=.018,j=j)
    def duvar(s,mt,a,b,z0,z1,ac=(),kal=.35,st=.24,wob=.035,c=(1,1,1),renk=None,sd=0):
        """a->b hattında düzensiz yüzeyli duvar; ac: (u0,u1,z0,z1) açıklıklar. Dış yüz: a->b'nin sağı"""
        st=.95 if AY.d else st
        a,b=V((*a,0)),V((*b,0));D=(b-a);L=D.length;D/=L;N=V((D.y,-D.x,0));k=SC[mt]
        U=sorted(set([0,L]+[u for o in ac for u in o[:2]]));Z=sorted(set([z0,z1]+[u for o in ac for u in o[2:]]))
        def bol(A):
            r=[]
            for p,q in zip(A,A[1:]):
                n=max(1,round((q-p)/st));r+=[p+(q-p)*i/n for i in range(n)]
            return r+[A[-1]]
        U,Z=bol(U),bol(Z);ic=lambda u,z:any(o[0]<u<o[1] and o[2]<z<o[3] for o in ac)
        kn=lambda u,z:any(o[0]-.01<=u<=o[1]+.01 and o[2]-.01<=z<=o[3]+.01 for o in ac)
        def P(u,z,de=0):
            p=a+D*u+V((0,0,z));w=noise.noise(V((p.x*.9+sd,p.y*.9,z*.9)))*wob*1.6+noise.noise(V((p.x*3+sd,p.y*3,z*3)))*wob*.8
            if kn(u,z):w*=.3
            e=min(u,L-u)/.3;w*=min(1,e) if e<1 else 1
            return p+N*(w-de)
        cl=lambda u,z:tuple(c[i]*(renk(u/L,(z-z0)/(z1-z0),a+D*u+V((0,0,z)))[i] if renk else 1) for i in range(3))
        for i in range(len(U)-1):
            for j in range(len(Z)-1):
                u0,u1,q0,q1=U[i],U[i+1],Z[j],Z[j+1]
                if ic((u0+u1)/2,(q0+q1)/2):continue
                s.yuz(mt,[P(u0,q0),P(u1,q0),P(u1,q1),P(u0,q1)],[((u+sd)/k,z/k) for u,z in((u0,q0),(u1,q0),(u1,q1),(u0,q1))],[cl(u0,q0),cl(u1,q0),cl(u1,q1),cl(u0,q1)])
        for o in ac:
            u0,u1,q0,q1=o
            for A,Bb in(((u0,q0),(u0,q1)),((u0,q1),(u1,q1)),((u1,q1),(u1,q0)),((u1,q0),(u0,q0))):
                p,q=P(*A),P(*Bb);s.yuz(mt,[p,q,P(*Bb,kal),P(*A,kal)],[(0,A[1]/k+A[0]/k),(0,Bb[1]/k+Bb[0]/k),(kal/k,Bb[1]/k+Bb[0]/k),(kal/k,A[1]/k+A[0]/k)],tuple(q*.8 for q in cl(*A)),flip=True)
    def kiremit(s,o,U,D,wid,lenf,c0=(.62,.27,.15)):
        """alaturka kiremit: o sol üst köşe, U sağa, D aşağı yön; lenf(u)=(başlangıç,bitiş)"""
        U,D=V(U).normalized(),V(D).normalized();N=D.cross(U).normalized()
        if N.z<0:N=-N
        if AY.d:
            n=6;P=lambda u,t:V(o)+U*u+D*t+N*.07
            for i in range(n):
                a,b=wid*i/n,wid*(i+1)/n;(p0,p1),(q0,q1)=lenf(a+1e-4),lenf(b-1e-4);f=rr(.9,1.1);s.yuz('kir',[P(a,p1),P(b,q1),P(b,q0),P(a,p0)],[(a/2.2,-p1/2.2),(b/2.2,-q1/2.2),(b/2.2,-q0/2.2),(a/2.2,-p0/2.2)],(f,f,f))
            return
        g=.24;n=int(wid/g)
        for i in range(n+1):
            u=(i+.5)*wid/(n+1);a,b=lenf(u)
            if b-a<.12:continue
            m=max(1,round((b-a)/.46));st=(b-a)/m
            for q in range(m):
                if R.random()<.003:continue
                t0,t1=a+q*st-.03,a+(q+1)*st+.05;dx=rr(-.014,.014);dy=rr(-.012,.02);r0,r1=.112,.137;w=rr(.72,1.22);y=noise.noise(V((u*.6,q*.4,o[0])))*.25
                f=(w+y);c=(c0[0]*f,c0[1]*f*rr(.92,1.1),c0[2]*f*rr(.9,1.15))
                if R.random()<.09:c=(.40*f,.33*f,.24*f)
                if R.random()<.05:c=(.40*f,.33*f,.2*f)
                P=[];K=3
                for t,r,l in((t0,r0,.035),(t1,r1,.06)):
                    for k in range(K+1):
                        an=PI*k/K;P.append(V(o)+U*(u+dx+math.cos(an)*r)+D*(t+dy)+N*(l+math.sin(an)*r*.8))
                for k in range(K):s.yuz('duz',[P[k],P[k+1],P[K+2+k],P[K+1+k]],[(0,0)]*4,[tuple(e*.62 for e in c)]*2+[c]*2,flip=True)
                if q<m-1:continue
                P2=[p-N*.03-D*0 for p in P[K+1:]]
                for k in range(K):s.yuz('duz',[P[K+1+k],P[K+2+k],P2[k+1],P2[k]],[(0,0)]*4,tuple(e*.8 for e in c),flip=True)
    def yaprak(s,pts,n0,c0=(.16,.27,.07),bo=(.09,.17)):
        if AY.d:pts=pts[::7];bo=(bo[0]*2.4,bo[1]*2.4)
        else:pts=pts[::2] if len(pts)>600 else pts;bo=(bo[0]*1.3,bo[1]*1.3) if len(pts)>300 else bo
        for p,n in pts:
            n=V(n).normalized();t=n.cross(V((rr(-1,1),rr(-1,1),rr(-1,1)))).normalized();y=(V((0,0,-1))-n*n.z*-1).normalized() if abs(n.z)<.9 else t
            y=(y+t*rr(-.7,.7)).normalized();x=n.cross(y);b=rr(*bo);e=n*b*rr(.1,.6);f=rr(.6,1.5);c=(c0[0]*f*rr(.85,1.25),c0[1]*f,c0[2]*f);p=V(p)+n*rr(.02,.12)
            q=[p-y*b*.1,p+x*b*.55+y*b*.45+e*.5,p+y*b*1.15+e*.2,p-x*b*.55+y*b*.45+e*.5]
            s.yuz('yaprak',q,[(0,0)]*4,[tuple(k*.7 for k in c),c,tuple(k*1.15 for k in c),c])
MT={}
def img(p,cs='sRGB'):
    i=bpy.data.images.load(B+'tx/'+p,check_existing=True);i.colorspace_settings.name=cs;return i
def malz(ad,ao=None):
    key=ad+(ao.name if ao else '')
    if key in MT:return MT[key]
    m=bpy.data.materials.new(key);m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;b=n['Principled BSDF'];b.inputs['Roughness'].default_value=.9
    vc=n.new('ShaderNodeVertexColor');vc.layer_name='Col'
    T={'tas':'castle_wall_slates','siva':'rough_plaster_broken','ahsap':'rough_wood'}.get(ad)
    if T:
        t=n.new('ShaderNodeTexImage');t.image=img(T+'.jpg');mx=n.new('ShaderNodeMix');mx.data_type='RGBA';mx.blend_type='MULTIPLY';mx.inputs[0].default_value=1
        l.new(t.outputs[0],mx.inputs[6]);l.new(vc.outputs[0],mx.inputs[7]);l.new(mx.outputs[2],b.inputs['Base Color'])
        q=n.new('ShaderNodeTexImage');q.image=img(T+'_n.jpg','Non-Color');nm=n.new('ShaderNodeNormalMap');nm.uv_map='UV0';l.new(q.outputs[0],nm.inputs[1]);l.new(nm.outputs[0],b.inputs['Normal'])
    else: l.new(vc.outputs[0],b.inputs['Base Color'])
    MT[key]=m;return m
def nesne(y,loc=(0,0,0),rz=0):
    """her malzeme ayrı nesne; UV0 doku, UV1 ışık haritası"""
    L=[]
    for mt,g in y.m.items():
        me=bpy.data.meshes.new(y.ad+'_'+mt);me.from_pydata(g['v'],[],g['f']);uv=me.uv_layers.new(name='UV0');co=me.color_attributes.new('Col','FLOAT_COLOR','CORNER');i=0
        for f,u,c in zip(g['f'],g['uv'],g['c']):
            for k in range(len(f)):uv.data[i].uv=u[k];co.data[i].color=(*c[k],1);i+=1
        o=bpy.data.objects.new(me.name,me);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=(0,0,rz);me.materials.append(malz(mt));o['mt']=mt;o['ad']=y.ad;L.append(o)
        bm=bmesh.new();bm.from_mesh(me);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=.0004)
        if mt=='duz' or mt=='yaprak':pass
        bm.to_mesh(me);bm.free()
        for p in me.polygons:p.use_smooth=mt!='yaprak'
    return L
