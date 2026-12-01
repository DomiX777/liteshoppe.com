import bpy, math, sys, os
from mathutils import Vector
D = os.path.dirname(os.path.abspath(__file__))
argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
MODE = argv[0] if argv else 'still'   # still | anim
FR = [int(x) for x in argv[1:]] if len(argv) > 1 else [1]
RES = 0.5 if MODE == 'still' else 2/3

bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'
S.cycles.samples = 28 if MODE == 'anim' else 24; S.cycles.use_adaptive_sampling = True
S.cycles.use_denoising = True
S.render.resolution_x, S.render.resolution_y = 1080, 1920; S.render.resolution_percentage = int(RES * 100)
S.render.fps = 30; S.frame_start, S.frame_end = 1, 210
S.view_settings.view_transform = 'AgX'; S.view_settings.look = 'AgX - Punchy'; S.view_settings.exposure = -0.3
S.cycles.max_bounces = 6

def hexc(h, a=1):
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple((x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4) for x in c) + (a,)

def mat(name, col, rough=.45, metal=0, emis=None, es=0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = hexc(col); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    return m

def img_mat(name, path, strength=1.0, alpha=False):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; N = nt.nodes; L = nt.links
    for n in list(N): N.remove(n)
    o = N.new('ShaderNodeOutputMaterial'); t = N.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(path)
    e = N.new('ShaderNodeEmission'); e.inputs['Strength'].default_value = strength
    p = N.new('ShaderNodeBsdfPrincipled'); p.inputs['Roughness'].default_value = .25
    L.new(t.outputs['Color'], e.inputs['Color']); L.new(t.outputs['Color'], p.inputs['Base Color'])
    ad = N.new('ShaderNodeAddShader'); L.new(e.outputs[0], ad.inputs[0]); L.new(p.outputs[0], ad.inputs[1])
    if alpha:
        tr = N.new('ShaderNodeBsdfTransparent'); mx = N.new('ShaderNodeMixShader')
        L.new(t.outputs['Alpha'], mx.inputs[0]); L.new(tr.outputs[0], mx.inputs[1]); L.new(ad.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], o.inputs[0])
    else: L.new(ad.outputs[0], o.inputs[0])
    return m

def smooth(o):
    bpy.context.view_layer.objects.active = o; o.select_set(True)
    try: bpy.ops.object.shade_smooth_by_angle(angle=math.radians(35))
    except Exception: bpy.ops.object.shade_smooth()
    o.select_set(False)

def rbox(name, size, loc, m, bev=.03, rot=(0, 0, 0), parent=None):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot); o = bpy.context.object; o.name = name
    o.scale = size; bpy.ops.object.transform_apply(scale=True)
    md = o.modifiers.new('bev', 'BEVEL'); md.width = bev; md.segments = 6; md.limit_method = 'NONE'
    smooth(o); o.data.materials.append(m)
    if parent: o.parent = parent
    return o

def cyl(name, r, d, loc, m, rot=(0, 0, 0), bev=.01, verts=64):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=d, location=loc, rotation=rot, vertices=verts); o = bpy.context.object; o.name = name
    md = o.modifiers.new('bev', 'BEVEL'); md.width = bev; md.segments = 4; md.limit_method = 'ANGLE'
    smooth(o); o.data.materials.append(m); return o

def plane(name, w, h, loc, m, rot=(math.radians(90), 0, 0), parent=None):
    bpy.ops.mesh.primitive_plane_add(size=1, location=loc, rotation=rot); o = bpy.context.object; o.name = name
    o.scale = (w, h, 1); bpy.ops.object.transform_apply(scale=True); o.data.materials.append(m)
    if parent: o.parent = parent
    return o

def empty(name, loc=(0, 0, 0), rot=(0, 0, 0)):
    o = bpy.data.objects.new(name, None); o.location = loc; o.rotation_euler = rot; S.collection.objects.link(o); return o

def key(o, attr, frame, val, interp=None):
    setattr(o, attr, val); o.keyframe_insert(data_path=attr, frame=frame)

# ---------- world / set ----------
W = bpy.data.worlds.new('W'); S.world = W; W.use_nodes = True
W.node_tree.nodes['Background'].inputs['Color'].default_value = hexc('#fbe3d3'); W.node_tree.nodes['Background'].inputs['Strength'].default_value = .4
WALL = mat('wall', '#f3c2a8', .9)
plane('wall', 14, 10, (0, 3.2, 2.5), WALL)
plane('floor', 14, 14, (0, 0, -1.0), WALL, rot=(0, 0, 0))
WOOD = mat('wood', '#e3bb8a', .5); BODY = mat('body', '#ffffff', .6); NAVY = mat('navy', '#1d2a4d', .35)
rbox('counterTop', (3.4, 1.5, .09), (0, .25, -.045), WOOD, .02)
rbox('counterBody', (3.3, 1.4, .95), (0, .3, -.55), BODY, .03)
rbox('counterStripe', (3.32, .02, .08), (0, -.405, -.3), mat('orange', '#e0673f', .4), .01)

# ---------- POS terminal ----------
DARK = mat('dark', '#2b2f3a', .35); GREY = mat('grey', '#dfe3ea', .4)
POS = empty('POS', (-.2, 0, 0))
rbox('posBase', (.46, .34, .05), (0, .05, .025), DARK, .02, parent=POS)
rbox('posNeck', (.09, .07, .32), (0, .1, .2), DARK, .02, parent=POS)
SCR = empty('posHead', (0, .06, .42), (math.radians(-14), 0, 0)); SCR.parent = POS
rbox('posFrame', (.86, .05, .56), (0, 0, .0), DARK, .03, parent=SCR)
plane('posScreen', .80, .50, (0, -.0265, 0), img_mat('posImg', D + '/pos.png', 1.0), parent=SCR)
# receipt printer
rbox('printer', (.28, .26, .14), (.47, .06, .07), GREY, .03, parent=POS)
rbox('slot', (.2, .02, .01), (.47, -.03, .14), DARK, .004, parent=POS)

# ---------- phone on stand ----------
PH = empty('PH', (.62, -.05, 0), (0, 0, math.radians(-12)))
rbox('stand', (.2, .16, .02), (0, .05, .01), GREY, .008).parent = PH
PHB = empty('phB', (0, .02, .21), (math.radians(-16), 0, 0)); PHB.parent = PH
rbox('phone', (.2, .022, .4), (0, 0, 0), NAVY, .025, parent=PHB)
plane('phScreen', .186, .384, (0, -.0115, 0), img_mat('phImg', D + '/phone.png', 1.3), parent=PHB)

# ---------- coffee cup + croissant plate ----------
CUP = mat('cup', '#ffffff', .25)
cyl('saucer', .13, .015, (-.78, .05, .008), CUP, bev=.006)
cyl('cup', .07, .1, (-.78, .05, .065), CUP, bev=.008)
cyl('coffee', .062, .005, (-.78, .05, .114), mat('coffee', '#5a3420', .2), bev=0)
bpy.ops.mesh.primitive_torus_add(major_radius=.035, minor_radius=.01, location=(-.71, .05, .07), rotation=(math.radians(90), 0, 0)); h = bpy.context.object; h.data.materials.append(CUP); smooth(h)
cyl('plant_pot', .08, .16, (1.02, .35, .08), mat('pot', '#e0673f', .5), bev=.01)
for i, (dx, dz, s) in enumerate([(0, .28, .11), (.06, .22, .09), (-.06, .23, .085), (0, .36, .07)]):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=s, location=(1.02 + dx, .35, dz)); o = bpy.context.object; o.data.materials.append(mat('leaf%d' % i, '#4fa463', .55)); smooth(o)

# ---------- notification cards (pop out of the phone) ----------
cards = []
for i, nm in enumerate(['c1', 'c2', 'c3']):
    e = empty('card%d' % i); m = img_mat(nm, D + '/%s.png' % nm, 1.1, alpha=True)
    p = plane('cardP%d' % i, .62, .62 * 220 / 900, (0, 0, 0), m); p.parent = e
    rb = rbox('cardB%d' % i, (.6, .012, .13), (0, .008, 0), mat('cb%d' % i, '#ffffff', .5), .02); rb.parent = e
    cards.append(e)
for i, e in enumerate(cards):
    f0 = 62 + i * 26; top = Vector((.45, -.3, 1.2 - i * .17))
    key(e, 'location', 1, Vector((.62, -.05, .3)))
    key(e, 'scale', 1, (0, 0, 0)); key(e, 'location', f0, Vector((.62, -.08, .3))); key(e, 'scale', f0, (0, 0, 0))
    key(e, 'location', f0 + 12, top + Vector((0, 0, .03))); key(e, 'scale', f0 + 10, (1.1, 1.1, 1.1)); key(e, 'scale', f0 + 16, (1, 1, 1))
    key(e, 'location', f0 + 18, top)
    e.rotation_euler = (0, 0, math.radians(-8))
    for fr, rz in ((f0, -40), (f0 + 12, -4), (f0 + 20, -8)): e.rotation_euler[2] = math.radians(rz); e.keyframe_insert('rotation_euler', frame=fr)

# receipt paper prints out
RC = empty('rcpt', (.47, -.04, .145)); RC.parent = POS
plane('receiptP', .13, .24, (0, 0, .12), img_mat('rimg', D + '/receipt.png', .9), parent=RC)
key(RC, 'scale', 1, (1, 1, 0)); key(RC, 'scale', 28, (1, 1, 0)); key(RC, 'scale', 58, (1, 1, 1))

# ---------- 3D logo ----------
bpy.ops.object.text_add(location=(0, .3, 1.78), rotation=(math.radians(90), 0, 0)); T = bpy.context.object; T.name = 'logo'
T.data.body = 'Koprax'; T.data.align_x = 'CENTER'; T.data.align_y = 'CENTER'; T.data.size = .42; T.data.extrude = .05; T.data.bevel_depth = .012; T.data.bevel_resolution = 4
T.data.materials.append(NAVY)
bpy.ops.object.text_add(location=(.0, .3, 1.47), rotation=(math.radians(90), 0, 0)); T2 = bpy.context.object
T2.data.body = 'POS'; T2.data.align_x = 'CENTER'; T2.data.align_y = 'CENTER'; T2.data.size = .22; T2.data.extrude = .04; T2.data.bevel_depth = .01
T2.data.materials.append(mat('yellow', '#f39a1e', .35))
for o, f0 in ((T, 140), (T2, 150)):
    z = o.location[2]
    key(o, 'location', 1, Vector((0, .3, z + 3))); key(o, 'location', f0, Vector((0, .3, z + 1.2))); key(o, 'scale', 1, (0, 0, 0)); key(o, 'scale', f0 - 1, (0, 0, 0)); key(o, 'scale', f0, (1, 1, 1))
    key(o, 'location', f0 + 10, Vector((0, .3, z - .05))); key(o, 'location', f0 + 15, Vector((0, .3, z + .03))); key(o, 'location', f0 + 19, Vector((0, .3, z)))
    o.rotation_euler = (math.radians(90), 0, math.radians(-25)); o.keyframe_insert('rotation_euler', frame=f0)
    o.rotation_euler = (math.radians(90), 0, 0); o.keyframe_insert('rotation_euler', frame=f0 + 16)

# ---------- lights ----------
def area(name, loc, power, size, col, target=(0, 0, .3)):
    l = bpy.data.lights.new(name, 'AREA'); l.energy = power; l.size = size; l.color = hexc(col)[:3]
    o = bpy.data.objects.new(name, l); o.location = loc; S.collection.objects.link(o)
    c = o.constraints.new('TRACK_TO'); t = empty(name + 't', target); c.target = t; c.track_axis = 'TRACK_NEGATIVE_Z'; c.up_axis = 'UP_Y'
area('key', (-2.2, -2.4, 2.8), 450, 2.5, '#fff1e0')
area('fill', (2.6, -2.0, 1.4), 220, 2.5, '#dfe8ff')
area('rim', (.5, 2.2, 2.6), 380, 2.0, '#ffffff')

# ---------- camera ----------
TG = empty('camT', (.1, 0, .55))
PIV = empty('pivot', (.1, 0, .55))
cam = bpy.data.cameras.new('cam'); cam.lens = 32; cam.sensor_fit = 'VERTICAL'; cam.sensor_height = 36
cam.dof.use_dof = True; cam.dof.focus_object = TG; cam.dof.aperture_fstop = 9.0
C = bpy.data.objects.new('cam', cam); S.collection.objects.link(C); S.camera = C; C.parent = PIV
c = C.constraints.new('TRACK_TO'); c.target = TG; c.track_axis = 'TRACK_NEGATIVE_Z'; c.up_axis = 'UP_Y'
key(C, 'location', 1, Vector((0, -2.0, .35))); key(C, 'location', 120, Vector((0, -2.5, .55))); key(C, 'location', 210, Vector((0, -2.85, .9)))
key(PIV, 'rotation_euler', 1, (0, 0, math.radians(-38))); key(PIV, 'rotation_euler', 130, (0, 0, math.radians(6))); key(PIV, 'rotation_euler', 210, (0, 0, math.radians(0)))
key(TG, 'location', 1, Vector((-.25, 0, .4))); key(TG, 'location', 110, Vector((.2, 0, .6))); key(TG, 'location', 165, Vector((.05, .1, .8))); key(TG, 'location', 210, Vector((.05, .1, .8)))

for a in bpy.data.actions:
    for fc in getattr(a, 'fcurves', []):
        for kp in fc.keyframe_points: kp.interpolation = 'BEZIER'; kp.easing = 'AUTO'

out = D + '/out/'
os.makedirs(out, exist_ok=True)
if MODE == 'still':
    for f in FR:
        S.frame_set(f); S.render.filepath = out + 's%03d.png' % f; bpy.ops.render.render(write_still=True)
else:
    S.frame_start, S.frame_end = FR[0], FR[1]
    S.render.filepath = out + 'f'; S.render.image_settings.file_format = 'PNG'
    bpy.ops.render.render(animation=True)
