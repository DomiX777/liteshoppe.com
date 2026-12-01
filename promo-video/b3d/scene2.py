import bpy, math, os, sys
from mathutils import Vector
D=os.path.dirname(os.path.abspath(__file__)); T=os.path.join(D,'tex')
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene; FPS=24; sc.render.fps=FPS; sc.frame_start=1; sc.frame_end=240
sc.render.resolution_x=576; sc.render.resolution_y=1024
sc.render.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.samples=int(os.environ.get('SAMPLES','10')); sc.cycles.use_denoising=True
sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'
sc.render.image_settings.file_format='PNG'
W=bpy.data.worlds.new('W'); sc.world=W; W.use_nodes=True; W.node_tree.nodes['Background'].inputs[0].default_value=(0.95,0.92,0.86,1); W.node_tree.nodes['Background'].inputs[1].default_value=0.35

def mat(name,col,rough=.6,img=None,emit=0,scale=1):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']
    b.inputs['Roughness'].default_value=rough
    if img:
        t=nt.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(os.path.join(T,img))
        if scale!=1:
            tc=nt.nodes.new('ShaderNodeTexCoord'); mp=nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(scale,scale,1)
            nt.links.new(tc.outputs['UV'],mp.inputs['Vector']); nt.links.new(mp.outputs['Vector'],t.inputs['Vector'])
        nt.links.new(t.outputs['Color'],b.inputs['Base Color'])
        if emit: nt.links.new(t.outputs['Color'],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=emit
    else:
        b.inputs['Base Color'].default_value=(*col,1)
        if emit: b.inputs['Emission Color'].default_value=(*col,1); b.inputs['Emission Strength'].default_value=emit
    return m
def put(o,m): o.data.materials.append(m); return o
def smooth(o):
    for p in o.data.polygons: p.use_smooth=True
    return o
def cube(name,loc,size,m):
    bpy.ops.mesh.primitive_cube_add(location=loc); o=bpy.context.object; o.name=name; o.scale=(size[0]/2,size[1]/2,size[2]/2); bpy.ops.object.transform_apply(scale=True); return put(o,m)
def plane(name,loc,size,rot,m):
    bpy.ops.mesh.primitive_plane_add(location=loc,rotation=rot); o=bpy.context.object; o.name=name; o.scale=(size[0]/2,size[1]/2,1); bpy.ops.object.transform_apply(scale=True); return put(o,m)
def sph(name,loc,r,m,scale=(1,1,1),seg=32):
    bpy.ops.mesh.primitive_uv_sphere_add(location=loc,radius=r,segments=seg,ring_count=seg//2); o=bpy.context.object; o.name=name; o.scale=scale; return smooth(put(o,m))
def cyl(name,loc,r,h,m,rot=(0,0,0)):
    bpy.ops.mesh.primitive_cylinder_add(location=loc,radius=r,depth=h,rotation=rot,vertices=64); o=bpy.context.object; o.name=name; return smooth(put(o,m))
def empty(name,loc,parent=None):
    o=bpy.data.objects.new(name,None); o.location=loc; sc.collection.objects.link(o)
    if parent: o.parent=parent
    return o
def par(o,p):
    o.parent=p; return o

# ---------- room ----------
M_floor=mat('floor',(0.93,0.9,0.84),.35)
M_wall=mat('wall',(0.97,0.93,0.85),.9)
M_zel=mat('zel',None,.3,img='zellige.png',scale=1)
M_wood=mat('wood',(0.55,0.32,0.17),.5)
M_wood2=mat('wood2',(0.75,0.24,0.14),.5)
plane('floor',(0,0,0),(12,12),(0,0,0),M_floor)
plane('ceil',(0,0,4),(12,12),(math.pi,0,0),M_wall)
plane('backwall',(0,3,2),(12,4),(math.pi/2,0,0),M_wall)
z=plane('zellige',(0,2.99,0.6),(12,1.2),(math.pi/2,0,0),M_zel)
# tile UVs repeat
for l in z.data.uv_layers[0].data: l.uv=(l.uv[0]*12/1.2*0.5, l.uv[1])
plane('frontwall',(0,-3.2,2),(12,4),(-math.pi/2,0,0),M_wall)
plane('leftwall',(-3.2,0,2),(12,4),(math.pi/2,0,math.pi/2),M_wall)
z2=plane('zel2',(-3.19,0,0.6),(12,1.2),(math.pi/2,0,math.pi/2),M_zel)
for l in z2.data.uv_layers[0].data: l.uv=(l.uv[0]*12/1.2*0.5, l.uv[1])
cube('trim',(0,2.97,1.22),(12,0.06,0.06),M_wood)
# painting
cube('frame',(-1.2,2.96,2.0),(0.95,0.05,0.75),mat('frm',(0.85,0.55,0.15),.4))
plane('paint',(-1.2,2.93,2.0),(0.82,0.62),(math.pi/2,0,0),mat('pnt',None,.8,img='painting.png'))
# door
cube('door',(1.9,2.95,1.1),(1.0,0.08,2.2),M_wood2)
sph('knob',(1.55,2.88,1.05),0.04,mat('gold',(0.9,0.7,0.2),.25))
# plant
cyl('pot',(-2.5,2.3,0.25),0.22,0.5,mat('pot',(0.85,0.4,0.2),.6))
for i in range(7):
    a=i*2*math.pi/7; o=sph(f'leaf{i}',(-2.5+0.12*math.cos(a),2.3+0.12*math.sin(a),0.85),0.08,mat('leaf',(0.25,0.55,0.25),.6) if i==0 else bpy.data.materials['leaf'],scale=(0.6,0.6,4))
    o.rotation_euler=(0.35*math.sin(a),0.35*math.cos(a),0)
# lamp
cyl('cord',(0.7,0.2,3.3),0.01,1.4,M_wood)
o=sph('shade',(0.7,0.2,2.55),0.28,mat('shade',(0.95,0.75,0.3),.5),scale=(1,1,0.7))
bpy.ops.object.light_add(type='POINT',location=(0.7,0.2,2.35)); L=bpy.context.object; L.data.energy=60; L.data.color=(1,0.85,0.6); L.data.shadow_soft_size=0.3
# table + chair (chair tucked at table, facing -Y)
M_tab=mat('tab',(0.62,0.38,0.2),.45)
cyl('tabletop',(0,0,0.75),0.45,0.05,M_tab); cyl('tableleg',(0,0,0.38),0.05,0.75,M_tab); cyl('tablefoot',(0,0,0.02),0.26,0.04,M_tab)
CY=0.8
cube('seat',(0,CY,0.33),(0.5,0.5,0.06),M_wood); cube('back',(0,CY+0.25,0.70),(0.5,0.05,0.68),M_wood)
for dx in (-0.22,0.22):
    for dy in (-0.22,0.22): cube('cl',(dx,CY+dy,0.15),(0.05,0.05,0.30),M_wood)
# tent card: two QR faces, A-frame
Mt=mat('tentm',None,.5,img='tent.png')
plane('tentA',(0,0.10,0.885),(0.17,0.23),(math.radians(-75),0,math.radians(180)),Mt)
plane('tentB',(0,0.04,0.885),(0.17,0.23),(math.radians(75),0,0),Mt)
cyl('cup',(0.28,-0.12,0.82),0.05,0.1,mat('cup',(1,1,1),.2))
# ---------- character ----------
M_skin=mat('skin',(1,0.95,0.9),.5); M_shirt=mat('shirt',(0.36,0.75,0.95),.55); M_ink=mat('ink',(0.03,0.03,0.05),.4)
M_hair=mat('hair',(0.08,0.07,0.07),.6); M_pants=mat('pants',(0.12,0.14,0.22),.6)
root=empty('root',(-2.6,CY,0))
body=sph('body',(0,0,0.98),0.26,M_shirt,scale=(1,0.85,1.65)); par(body,root)
head=sph('head',(0,0,1.58),0.24,M_skin); par(head,root)
hair=sph('hair',(0,0.04,1.66),0.25,M_hair,scale=(1.04,1,0.72)); par(hair,root)
for i in range(6):
    a=-0.9+i*0.36; o=sph(f'curl{i}',(0.2*math.sin(a),-0.12+0.0*i,1.77+0.04*math.cos(a)),0.07,M_hair); par(o,root)
for sx in (-1,1):
    e=sph('eye',(0.08*sx,-0.22,1.6),0.028,M_ink); par(e,root)
    bpy.ops.mesh.primitive_torus_add(location=(0.08*sx,-0.235,1.6),rotation=(math.pi/2,0,0),major_radius=0.065,minor_radius=0.008); g=bpy.context.object; put(g,M_ink); par(g,root)
cube('bridge',(0,-0.235,1.6),(0.04,0.01,0.01),M_ink).parent=root
cd=bpy.data.curves.new('smile','CURVE'); cd.dimensions='3D'; cd.bevel_depth=0.009
sp=cd.splines.new('BEZIER'); sp.bezier_points.add(2)
for i,(x,zz) in enumerate(((-0.06,1.505),(0,1.475),(0.06,1.505))):
    bp=sp.bezier_points[i]; bp.co=(x,-0.228,zz); bp.handle_left_type=bp.handle_right_type='AUTO'
smile=bpy.data.objects.new('smile',cd); sc.collection.objects.link(smile); smile.data.materials.append(M_ink); smile.parent=root
mouth=sph('mouth',(0,-0.222,1.49),0.045,mat('mouthm',(0.35,0.05,0.07),.5),scale=(1,0.4,0.05)); par(mouth,root)
hips={}
for sx,nm in ((-1,'L'),(1,'R')):
    h=empty('hip'+nm,(0.08*sx,0,0.6),root); hips[nm]=h
    th=cyl('thigh'+nm,(0,0,-0.15),0.026,0.3,M_ink); th.parent=h
    kn=empty('knee'+nm,(0,0,-0.3),h); hips[nm+'k']=kn
    sn=cyl('shin'+nm,(0,0,-0.15),0.025,0.3,M_ink); sn.parent=kn
    sh=sph('shoe'+nm,(0,-0.05,-0.27),0.06,M_ink,scale=(0.8,1.5,0.6)); sh.parent=kn
arms={}
for sx,nm in ((-1,'L'),(1,'R')):
    s=empty('sh'+nm,(0.25*sx,0,1.18),root); arms[nm]=s
    a=cyl('arm'+nm,(0,0,-0.2),0.022,0.4,M_ink); a.parent=s
    hd=sph('hand'+nm,(0,0,-0.42),0.045,M_skin); hd.parent=s
from mathutils import Quaternion, Euler
phone=empty('phone',(0,0,0),root)
pb=cube('phonebody',(0,0,0),(0.09,0.012,0.18),M_ink); pb.parent=phone
s1=plane('scr_scan',(0,-0.0065,0),(0.08,0.168),(math.pi/2,0,0),mat('ss',None,.4,img='screen_scan.png',emit=1.2)); s1.parent=phone
s2=plane('scr_menu',(0,-0.0068,0),(0.08,0.168),(math.pi/2,0,0),mat('sm',None,.4,img='screen_menu.png',emit=1.2)); s2.parent=phone

def key(o,path,frame,val):
    setattr(o,path,val); o.keyframe_insert(data_path=path,frame=frame)
def ss(a,b,f,f0,f1):
    u=min(1,max(0,(f-f0)/(f1-f0))); u=u*u*(3-2*u); return a+(b-a)*u
R90=math.radians(90)
# ---- walk along +x at y=CY, then turn and slide onto seat ----
X0,X1=-2.6,-0.55
for f in range(1,57):
    u=(f-1)/55; x=X0+(X1-X0)*u
    ph=math.sin((f-1)/7*math.pi); sw=math.radians(26)*ph
    key(root,'location',f,(x,CY,0.025*abs(ph)))
    key(hips['L'],'rotation_euler',f,(sw,0,0)); key(hips['R'],'rotation_euler',f,(-sw,0,0))
    key(hips['Lk'],'rotation_euler',f,(math.radians(30)*max(0,-ph),0,0)); key(hips['Rk'],'rotation_euler',f,(math.radians(30)*max(0,ph),0,0))
    key(arms['L'],'rotation_euler',f,(-sw*0.7,0,0)); key(arms['R'],'rotation_euler',f,(sw*0.7,0,0))
key(root,'rotation_euler',1,(0,0,R90)); key(root,'rotation_euler',56,(0,0,R90)); key(root,'rotation_euler',66,(0,0,0))
for nm in 'LR':
    key(hips[nm],'rotation_euler',62,(0,0,0)); key(hips[nm+'k'],'rotation_euler',62,(0,0,0))
    key(hips[nm],'rotation_euler',84,(-R90,0,0)); key(hips[nm+'k'],'rotation_euler',84,(R90,0,0))
key(arms['R'],'rotation_euler',62,(0,0,0)); key(arms['L'],'rotation_euler',62,(0,0,0))
key(root,'location',66,(X1,CY,0)); key(root,'location',84,(0,CY,-0.22))
# ---- arm solver (root-local) ----
SH={'L':Vector((-0.25,0,1.18)),'R':Vector((0.25,0,1.18))}; AL=0.42
def aim(nm,target):
    d=(Vector(target)-SH[nm]).normalized(); q=Vector((0,0,-1)).rotation_difference(d); return q, SH[nm]+d*AL
# left hand rests on table
qL,_=aim('L',(-0.12,-0.42,1.0)); key(arms['L'],'rotation_euler',84,(0,0,0)); key(arms['L'],'rotation_euler',96,qL.to_euler())
# right hand: pocket -> scan pose -> lowered
Qscan=Quaternion((1,0,0),math.radians(20))@Quaternion((0,0,1),math.pi)
Qpock=Quaternion((0,0,1),math.pi)@Quaternion((1,0,0),0)
GRIP=Vector((0,-0.02,0.075))   # phone centre relative to hand, phone space (hand behind bottom)
P_pock=Vector((0.33,0.02,0.82)); P_scan=Vector((0.06,-0.37,1.16)); P_low=Vector((0.2,-0.33,1.0))
def pose_at(f):
    if f<=100: return None
    if f<=106: return ('pock',P_pock,Qpock,ss(0,1,f,100,106))
    if f<=124: return ('mv',P_pock.lerp(P_scan,ss(0,1,f,106,124)),Qpock.slerp(Qscan,ss(0,1,f,106,124)),1)
    if f<=186: return ('mv',P_scan+Vector((0,0,0.01*math.sin((f-124)/9))),Qscan,1)
    u=ss(0,1,f,186,200); return ('mv',P_scan.lerp(P_low,u),Qscan,1)
qprev=None
for f in range(98,241):
    p=pose_at(f)
    if p is None:
        key(arms['R'],'rotation_euler',f,(0,0,0)); key(phone,'scale',f,(0,0,0)); key(phone,'location',f,(0.25,0,0.76)); continue
    _,hand,qph,sc_=p
    q,hp=aim('R',hand)
    e=q.to_euler('XYZ',qprev) if qprev else q.to_euler(); qprev=e
    key(arms['R'],'rotation_euler',f,e)
    key(phone,'location',f,hp+qph@GRIP); key(phone,'rotation_mode','QUATERNION') if False else None
    phone.rotation_mode='QUATERNION'; key(phone,'rotation_quaternion',f,qph); key(phone,'scale',f,(sc_,sc_,sc_))
# screen swap
for o,v0,v1 in ((s1,False,True),(s2,True,False)):
    o.hide_render=v0; o.keyframe_insert('hide_render',frame=1); o.keyframe_insert('hide_render',frame=149); o.hide_render=v1; o.keyframe_insert('hide_render',frame=150)
# happy bounce at menu + mouth talk
for f,dz in ((152,0),(156,0.03),(160,0),(164,0.02),(168,0)):
    key(root,'location',f,(0,CY,-0.22+dz))
for f,sz in ((1,0.05),(204,0.05),(208,0.7),(213,0.2),(218,0.8),(224,0.25),(230,0.7),(236,0.1),(240,0.05)):
    key(mouth,'scale',f,(1,0.4,sz))
# ---------- cameras ----------
def cam(name,loc,target,lens=30):
    c=bpy.data.cameras.new(name); c.lens=lens; o=bpy.data.objects.new(name,c); sc.collection.objects.link(o); o.location=loc
    t=empty(name+'_t',target); cn=o.constraints.new('TRACK_TO'); cn.target=t; cn.track_axis='TRACK_NEGATIVE_Z'; cn.up_axis='UP_Y'; return o,t
c1,t1=cam('cam_wide',(-1.2,-3.0,1.4),(-1.6,0.6,0.9),26)
key(c1,'location',1,(-1.5,-3.1,1.45)); key(c1,'location',96,(-0.1,-2.6,1.35))
key(t1,'location',1,(-1.9,0.6,0.95)); key(t1,'location',96,(0,0.5,0.85))
c2,t2=cam('cam_ots',(0.62,1.45,1.78),(0.06,0.3,0.95),50)
key(c2,'location',97,(0.66,1.5,1.8)); key(c2,'location',196,(0.55,1.3,1.7))
c3,t3=cam('cam_front',(0.3,-1.7,1.2),(0,0.75,1.0),35)
key(c3,'location',197,(0.35,-1.8,1.2)); key(c3,'location',240,(0.25,-1.45,1.18))
for f,c in ((1,c1),(97,c2),(197,c3)):
    m=sc.timeline_markers.new(f'm{f}',frame=f); m.camera=c
sc.camera=c1
# extra fill light
bpy.ops.object.light_add(type='AREA',location=(1.5,-3,3.2)); A=bpy.context.object; A.data.energy=160; A.data.size=3; A.rotation_euler=(math.radians(50),0,math.radians(20))
bpy.ops.object.light_add(type='SUN',location=(0,0,5)); Su=bpy.context.object; Su.data.energy=1.4; Su.data.color=(1,0.93,0.82); Su.rotation_euler=(math.radians(40),math.radians(15),math.radians(-30))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(D,'scene.blend'))
print('saved')
