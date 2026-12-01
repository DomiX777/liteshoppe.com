import bpy, sys
bpy.ops.wm.open_mainfile(filepath='scene.blend')
sc=bpy.context.scene; sc.cycles.samples=3; sc.render.resolution_x=216; sc.render.resolution_y=384
out=sys.argv[sys.argv.index('--')+1]; fr=[int(x) for x in sys.argv[sys.argv.index('--')+2].split(',')]
for f in fr:
    sc.frame_set(f); sc.render.filepath=f'{out}/p{f:04d}.png'; bpy.ops.render.render(write_still=True)
