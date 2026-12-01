import bpy, sys
bpy.ops.wm.open_mainfile(filepath='scene.blend')
sc=bpy.context.scene; sc.cycles.samples=10
sc.render.filepath=sys.argv[sys.argv.index('--')+1]+'/f####'
sc.render.image_settings.file_format='PNG'
bpy.ops.render.render(animation=True)
