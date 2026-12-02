"""Remplace le fond (texturé) d'un dessin posé en carreau par la couleur de la page,
en partant des bords du carreau (l'intérieur du dessin n'est pas touché).
Usage : nettoie.py src out x0,y0,x1,y1 [tolérance]"""
import sys, collections
from collections import deque
from PIL import Image
src,out,box=sys.argv[1],sys.argv[2],sys.argv[3]; tol=int(sys.argv[4]) if len(sys.argv)>4 else 45
im=Image.open(src).convert("RGB"); px=im.load(); BG=px[5,5]
x0,y0,x1,y1=map(int,box.split(","))
T=collections.Counter(im.crop((x0+10,y0+10,x1-10,y0+50)).getdata()).most_common(1)[0][0]
near=lambda c,r,t: abs(c[0]-r[0])+abs(c[1]-r[1])+abs(c[2]-r[2])<=t
seen=set(); q=deque([(x,y) for x in range(x0,x1) for y in (y0,y1-1)]+[(x,y) for y in range(y0,y1) for x in (x0,x1-1)]); n=0
while q:
    x,y=q.popleft()
    if (x,y) in seen or not(x0<=x<x1 and y0<=y<y1): continue
    seen.add((x,y)); c=px[x,y]
    if near(c,T,tol) or near(c,BG,30):
        px[x,y]=BG; n+=1; q.extend(((x+1,y),(x-1,y),(x,y+1),(x,y-1)))
im.save(out); print("page",BG,"carreau",T,"pixels nettoyés",n)
