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
# table + chair
M_tab=mat('tab',(0.62,0.38,0.2),.45)
cyl('tabletop',(1.0,-0.2,0.75),0.5,0.05,M_tab); cyl('tableleg',(1.0,-0.2,0.38),0.05,0.75,M_tab); cyl('tablefoot',(1.0,-0.2,0.02),0.28,0.04,M_tab)
cube('seat',(0.1,0.15,0.46),(0.5,0.5,0.06),M_wood); cube('back',(0.1,0.42,0.85),(0.5,0.05,0.75),M_wood)
for dx in (-0.22,0.22):
    for dy in (-0.07,0.37): cube('cl',(0.1+dx,dy,0.22),(0.05,0.05,0.44),M_wood)
# tent card + cup
tent=plane('tent',(1.05,-0.25,0.92),(0.18,0.24),(math.radians(80),0,math.radians(-35)),mat('tentm',None,.5,img='tent.png'))
cyl('cup',(0.8,-0.45,0.82),0.05,0.1,mat('cup',(1,1,1),.2))

# ---------- character ----------
M_skin=mat('skin',(1,0.95,0.9),.5); M_shirt=mat('shirt',(0.36,0.75,0.95),.55); M_ink=mat('ink',(0.03,0.03,0.05),.4)
M_hair=mat('hair',(0.08,0.07,0.07),.6); M_pants=mat('pants',(0.12,0.14,0.22),.6)
root=empty('root',(-2.6,0.6,0))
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
    sh=sph('shoe'+nm,(0,-0.05,-0.3),0.06,M_ink,scale=(0.8,1.5,0.6)); sh.parent=kn
arms={}
for sx,nm in ((-1,'L'),(1,'R')):
    s=empty('sh'+nm,(0.25*sx,0,1.18),root); arms[nm]=s
    a=cyl('arm'+nm,(0,0,-0.2),0.022,0.4,M_ink); a.parent=s
    hd=sph('hand'+nm,(0,0,-0.42),0.045,M_skin); hd.parent=s
# phone in right hand
phone=empty('phone',(0,-0.07,-0.47),arms['R'])
pb=cube('phonebody',(0,0,0),(0.09,0.012,0.18),M_ink); pb.parent=phone
s1=plane('scr_scan',(0,-0.0065,0),(0.08,0.168),(math.pi/2,0,0),mat('ss',None,.4,img='screen_scan.png',emit=1.2)); s1.parent=phone
s2=plane('scr_menu',(0,-0.0068,0),(0.08,0.168),(math.pi/2,0,0),mat('sm',None,.4,img='screen_menu.png',emit=1.2)); s2.parent=phone

# ---------- animation ----------
def key(o,path,frame,val,idx=None):
    setattr(o,path,val) if idx is None else getattr(o,path).__setitem__(idx,val)
    o.keyframe_insert(data_path=path,frame=frame,index=-1 if idx is None else idx)
# walk in, facing +x
key(root,'rotation_euler',1,(0,0,math.radians(90)))
key(root,'location',1,(-2.6,0.6,0))
key(root,'location',60,(0.1,0.15,0))
key(root,'rotation_euler',60,(0,0,math.radians(90)))
key(root,'rotation_euler',72,(0,0,math.radians(-15)))
key(root,'location',72,(0.1,0.15,0))
key(root,'location',86,(0.1,0.15,-0.28))
for f in range(1,61,6):
    sw=math.radians(28)*(1 if (f//6)%2==0 else -1)
    key(hips['L'],'rotation_euler',f,(sw,0,0)); key(hips['R'],'rotation_euler',f,(-sw,0,0))
    key(arms['L'],'rotation_euler',f,(-sw*0.7,0,0)); key(arms['R'],'rotation_euler',f,(sw*0.7,0,0))
    key(root,'location',f,(-2.6+2.7*(f-1)/59,0.6-0.45*(f-1)/59,0.03*abs(math.sin(f/6*math.pi))))
for nm in 'LR':
    key(hips[nm],'rotation_euler',66,(0,0,0)); key(hips[nm],'rotation_euler',86,(math.radians(-90),0,0))
    key(hips[nm+'k'],'rotation_euler',66,(0,0,0)); key(hips[nm+'k'],'rotation_euler',86,(math.radians(90),0,0))
    key(arms[nm],'rotation_euler',66,(0,0,0))
key(arms['L'],'rotation_euler',86,(math.radians(-20),0,math.radians(-10)))
# raise phone
key(arms['R'],'rotation_euler',100,(0,0,0))
key(arms['R'],'rotation_euler',116,(math.radians(-110),0,math.radians(30)))
key(phone,'rotation_euler',100,(0,0,0)); key(phone,'rotation_euler',116,(math.radians(105),0,math.radians(-15)))
# screen swap
for o,v0,v1 in ((s1,False,True),(s2,True,False)):
    o.hide_render=v0; o.keyframe_insert('hide_render',frame=1); o.hide_render=v0; o.keyframe_insert('hide_render',frame=158); o.hide_render=v1; o.keyframe_insert('hide_render',frame=159)
# mouth smile/talk
for f,sz in ((1,0.05),(200,0.05),(204,0.7),(209,0.2),(214,0.8),(220,0.25),(226,0.7),(232,0.1),(240,0.05)):
    mouth.scale=(1,0.4,sz); mouth.keyframe_insert('scale',frame=f)
# linear-ish
for o in bpy.data.objects:
    if o.animation_data and o.animation_data.action:
        for fc in getattr(o.animation_data.action,'fcurves',[]):
            for k in fc.keyframe_points: k.interpolation='BEZIER'

# ---------- cameras ----------
def cam(name,loc,target,lens=30):
    c=bpy.data.cameras.new(name); c.lens=lens; o=bpy.data.objects.new(name,c); sc.collection.objects.link(o); o.location=loc
    t=empty(name+'_t',target); cn=o.constraints.new('TRACK_TO'); cn.target=t; cn.track_axis='TRACK_NEGATIVE_Z'; cn.up_axis='UP_Y'; return o,t
c1,t1=cam('cam_wide',(-0.5,-3.4,1.5),(-0.5,0.5,0.95),26)
key(c1,'location',1,(-1.4,-3.3,1.45)); key(c1,'location',96,(0.2,-2.9,1.3))
key(t1,'location',1,(-1.6,0.5,0.95)); key(t1,'location',96,(0.4,0.1,0.85))
c2,t2=cam('cam_qr',(1.6,-1.1,1.15),(1.02,-0.22,0.92),40)
key(c2,'location',97,(1.65,-1.15,1.2)); key(c2,'location',150,(1.5,-1.0,1.1))
c3,t3=cam('cam_phone',(0.75,-0.95,1.5),(0.32,-0.25,1.0),55)
c4,t4=cam('cam_face',(0.6,-2.2,1.35),(0.25,0.1,1.0),35)
key(c4,'location',196,(0.7,-2.4,1.35)); key(c4,'location',240,(0.55,-1.9,1.3))
# phone close-up target follows phone
cn=c3.constraints[0]; cn.target=phone
for f,c in ((1,c1),(97,c2),(150,c3),(196,c4)):
    m=sc.timeline_markers.new(f'm{f}',frame=f); m.camera=c
sc.camera=c1
# extra fill light
bpy.ops.object.light_add(type='AREA',location=(1.5,-3,3.2)); A=bpy.context.object; A.data.energy=160; A.data.size=3; A.rotation_euler=(math.radians(50),0,math.radians(20))
bpy.ops.object.light_add(type='SUN',location=(0,0,5)); Su=bpy.context.object; Su.data.energy=1.4; Su.data.color=(1,0.93,0.82); Su.rotation_euler=(math.radians(40),math.radians(15),math.radians(-30))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(D,'scene.blend'))
print('saved')
