import bpy, sys, time
bpy.ops.wm.open_mainfile(filepath='scene.blend')
sc=bpy.context.scene; sc.cycles.samples=10
out=sys.argv[sys.argv.index('--')+1]
for f in [30,120,175,225]:
    sc.frame_set(f); t=time.time(); sc.render.filepath=f'{out}/f{f}.png'; bpy.ops.render.render(write_still=True); print('frame',f,round(time.time()-t,1),'s')
