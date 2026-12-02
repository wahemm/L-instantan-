"""Pose un export Canva à fond transparent sur une couleur de fond, recolore les textes
(titre, tranche, logo). Option --blanc : rend transparent le blanc autour de l'illustration de face.
Usage : compose.py base_t.png sortie.png FOND TEXTE [--blanc]"""
import sys
import numpy as np
from PIL import Image
src,out,fond,texte=sys.argv[1:5]
hexc=lambda h: np.array([int(h[i:i+2],16) for i in (0,2,4)],dtype=np.float32)
im=np.asarray(Image.open(src).convert("RGBA")).astype(np.float32)
rgb=im[...,:3]; a=im[...,3:]/255.0
if "--blanc" in sys.argv:
    from collections import deque
    x0,y0,x1,y1=2290,760,3375,1850
    sub=rgb[y0:y1,x0:x1]; al=a[y0:y1,x0:x1,0]
    white=(sub.min(2)>=235)&(al>0.5)
    H,W=white.shape; seen=np.zeros_like(white)
    q=deque()
    for x in range(W):
        for y in (0,H-1):
            if white[y,x] or al[y,x]<0.5: q.append((y,x)); seen[y,x]=True
    for y in range(H):
        for x in (0,W-1):
            if (white[y,x] or al[y,x]<0.5) and not seen[y,x]: q.append((y,x)); seen[y,x]=True
    while q:
        y,x=q.popleft()
        for dy,dx in ((1,0),(-1,0),(0,1),(0,-1)):
            ny,nx=y+dy,x+dx
            if 0<=ny<H and 0<=nx<W and not seen[ny,nx] and (white[ny,nx] or al[ny,nx]<0.5):
                seen[ny,nx]=True; q.append((ny,nx))
    # lisière : pixels clairs voisins de la zone vidée → alpha selon blancheur
    m=seen.copy()
    al[m]=0
    edge=np.zeros_like(m)
    for dy in (-1,0,1):
        for dx in (-1,0,1): edge|=np.roll(np.roll(m,dy,0),dx,1)
    edge&=~m
    wn=np.clip((sub.min(2)-180)/75,0,1)
    al[edge]=al[edge]*(1-wn[edge])
    a[y0:y1,x0:x1,0]=al
zones=np.zeros(a.shape[:2],bool)
zones[160:640,2000:3664]=True; zones[1000:1610,1850:1975]=True; zones[2230:2330,780:1210]=True
rgb[zones]=hexc(texte)
res=rgb*a+hexc(fond)*(1-a)
Image.fromarray(np.clip(res+0.5,0,255).astype(np.uint8)).save(out)
