"""Décline une couverture (fond uni) dans une autre couleur de fond + couleur de texte,
en gardant des bords lissés propres.
Usage : variante.py base.png sortie.png FOND TEXTE [halo=cx,cy,r,COULEUR]
FOND/TEXTE en hex (ex. c1272d). Zones texte : titre, tranche, logo."""
import sys
import numpy as np
from PIL import Image
src,out,fond,texte=sys.argv[1:5]
hexc=lambda h: np.array([int(h[i:i+2],16) for i in (0,2,4)],dtype=np.float32)
im=np.asarray(Image.open(src).convert("RGB")).astype(np.float32); H,W,_=im.shape
b=im[5,5].copy(); bn=hexc(fond); tn=hexc(texte)
# fond cible (avec halo éventuel, lissé)
B=np.empty_like(im); B[:]=bn
for a in sys.argv[5:]:
    if a.startswith("halo="):
        cx,cy,r,c=a[5:].split(","); cx,cy,r=float(cx),float(cy),float(r)
        yy,xx=np.mgrid[0:H,0:W]; dd=np.sqrt((xx-cx)**2+(yy-cy)**2)
        cov=np.clip(r+0.5-dd,0,1)[...,None]; B=B*(1-cov)+hexc(c)*cov
D=np.abs(im-b).sum(2); bg=D<=3
near=bg.copy()
for dy in range(-2,3):
    for dx in range(-2,3): near|=np.roll(np.roll(bg,dy,0),dx,1)
E=(~bg)&near
# couleur "pleine" voisine = pixel le plus éloigné du fond dans 5x5
best=D.copy(); F=im.copy()
for dy in range(-3,4):
    for dx in range(-3,4):
        Ds=np.roll(np.roll(D,dy,0),dx,1); m=Ds>best
        best=np.where(m,Ds,best); F=np.where(m[...,None],np.roll(np.roll(im,dy,0),dx,1),F)
fb=F-b; den=np.maximum((fb*fb).sum(2),1.0)
al=np.clip(((im-b)*fb).sum(2)/den,0,1)[...,None]
# ancienne couleur texte = couleur la plus fréquente non-fond dans le titre
reg=im[300:500,2100:3560].reshape(-1,3); regD=np.abs(reg-b).sum(1); cand=reg[regD>150]
vals,cnt=np.unique(cand.astype(np.int32),axis=0,return_counts=True); told=vals[cnt.argmax()].astype(np.float32)
zones=np.zeros((H,W),bool)
zones[160:640,2000:3664]=True; zones[1000:1610,1850:1975]=True; zones[2230:2330,780:1210]=True
istext=zones&(np.abs(F-told).sum(2)<60)
F2=np.where(istext[...,None],tn,F)
res=im.copy()
res[bg]=B[bg]
mix=al*F2+(1-al)*B
res[E]=mix[E]
solid=zones&(~bg)&(~E)&(np.abs(im-told).sum(2)<40)
res[solid]=tn
Image.fromarray(np.clip(res+0.5,0,255).astype(np.uint8)).save(out)
print("ok",out,"ancien fond",b.astype(int),"ancien texte",told.astype(int))
