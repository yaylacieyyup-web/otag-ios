from t1 import *
import bina as Q
for ad,f in Q.Bn.items():
    r=[]
    AY.kb=1
    for d in(0,1):
        AY.d=d;R.seed(sum(map(ord,ad)))
        try:y=f();r.append(sum(len(p)-2 for g in y.m.values() for p in g['f']))
        except Exception as e:
            import traceback;traceback.print_exc();r.append('HATA')
    print(ad,r)
