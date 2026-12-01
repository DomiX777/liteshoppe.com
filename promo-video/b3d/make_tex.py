from PIL import Image, ImageDraw, ImageFont
import math, random
T='tex/'
# zellige tile (8-point star pattern), seamless 512
S=512; im=Image.new('RGB',(S,S),(245,240,228)); d=ImageDraw.Draw(im)
cols=[(32,110,96),(34,74,140),(214,120,46)]
for gx in range(4):
    for gy in range(4):
        cx,cy=gx*128+64,gy*128+64
        pts=[]
        for k in range(16):
            r=56 if k%2==0 else 30
            a=k*math.pi/8+math.pi/16
            pts.append((cx+r*math.cos(a),cy+r*math.sin(a)))
        d.polygon(pts,fill=cols[(gx+gy)%3],outline=(250,246,236))
        d.ellipse((cx-14,cy-14,cx+14,cy+14),fill=(250,246,236))
        d.rectangle((gx*128-6,gy*128-6,gx*128+6,gy*128+6),fill=cols[(gx+gy+1)%3])
for i in range(0,S,128): d.line([(i,0),(i,S)],fill=(225,218,200),width=3); d.line([(0,i),(S,i)],fill=(225,218,200),width=3)
im.save(T+'zellige.png')
# QR
q=Image.new('RGB',(256,256),'white'); qd=ImageDraw.Draw(q); random.seed(4)
cell=256//29
for y in range(25):
    for x in range(25):
        corner=(x<7 and y<7) or (x>17 and y<7) or (x<7 and y>17)
        if corner:
            lx,ly=x%18 if x>17 else x, y%18 if y>17 else y
            on = lx in (0,6) or ly in (0,6) or (2<=lx<=4 and 2<=ly<=4)
        else: on=random.random()<.5
        if on: qd.rectangle((16+x*9,16+y*9,16+x*9+8,16+y*9+8),fill='black')
q.save(T+'qr.png')
# table tent card
tent=Image.new('RGB',(300,400),(255,255,255)); td=ImageDraw.Draw(tent)
f=ImageFont.truetype('../fonts/Cairo.ttf',44); f2=ImageFont.truetype('../fonts/Cairo.ttf',30)
td.rectangle((0,0,299,399),outline=(30,40,80),width=10)
tent.paste(q.resize((220,220)),(40,40)); td.text((150,300),'SCAN ME',font=f,fill=(30,40,80),anchor='mm'); td.text((150,355),'MENU',font=f2,fill=(214,120,46),anchor='mm')
tent.save(T+'tent.png')
# phone screens 360x760
def screen(kind):
    s=Image.new('RGB',(360,760),(245,248,255)); sd=ImageDraw.Draw(s)
    if kind=='scan':
        s.paste((20,24,36),(0,0,360,760)); s.paste(q.resize((220,220)),(70,250))
        for (x,y,dx,dy) in [(60,240,1,1),(300,240,-1,1),(60,480,1,-1),(300,480,-1,-1)]:
            sd.line([(x,y),(x+40*dx,y)],fill=(255,200,61),width=8); sd.line([(x,y),(x,y+40*dy)],fill=(255,200,61),width=8)
        sd.line([(60,370),(300,370)],fill=(56,189,248),width=6)
        sd.text((180,600),'Scanning…',font=f2,fill='white',anchor='mm')
    else:
        sd.rectangle((0,0,360,110),fill=(30,42,92)); sd.text((180,58),'MENU',font=f,fill='white',anchor='mm')
        items=[('Tajine',(214,120,46),'65 DH'),('Couscous',(234,180,60),'70 DH'),('Pizza',(220,70,70),'55 DH'),('Jus',(60,170,110),'20 DH')]
        for i,(n,c,p) in enumerate(items):
            y=135+i*145; sd.rounded_rectangle((18,y,342,y+125),20,fill='white',outline=(210,215,230),width=3)
            sd.rounded_rectangle((32,y+14,128,y+110),16,fill=c); sd.text((150,y+40),n,font=f2,fill=(30,42,92),anchor='lm'); sd.text((150,y+85),p,font=f2,fill=(214,120,46),anchor='lm')
        sd.rounded_rectangle((40,700,320,750),25,fill=(60,170,110)); sd.text((180,724),'Order ✓',font=f2,fill='white',anchor='mm')
    s.save(T+f'screen_{kind}.png')
screen('scan'); screen('menu')
# painting
p=Image.new('RGB',(300,220),(250,200,120)); pd=ImageDraw.Draw(p)
pd.ellipse((180,40,250,110),fill=(240,110,60)); 
for i,(h,c) in enumerate([(120,(120,70,140)),(90,(60,90,160)),(140,(200,80,90)),(100,(90,60,130))]): pd.rectangle((20+i*65,220-h,70+i*65,220),fill=c)
p.save(T+'painting.png')
print('ok')
