import sys;sys.path.insert(0,'/tmp/claude-0/s/580415050565/scratchpad/bl')
from lib import *
import time
def temiz():
    bpy.ops.wm.read_factory_settings(use_empty=True)
def goster(cam,hed,ad,W=900,H=900,sm=24,lens=32):
    s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=sm;s.cycles.use_denoising=True;s.render.resolution_x=W;s.render.resolution_y=H;w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.55,.68,.9,1);w.node_tree.nodes['Background'].inputs[1].default_value=.8
    l=bpy.data.objects.new('g',bpy.data.lights.new('g','SUN'));l.data.energy=4;l.data.angle=.02;l.data.color=(1,.85,.65);l.rotation_euler=(.9,.15,-.6);s.collection.objects.link(l)
    c=bpy.data.objects.new('c',bpy.data.cameras.new('c'));c.data.lens=lens;c.location=cam;c.rotation_euler=(V(hed)-V(cam)).to_track_quat('-Z','Y').to_euler();s.collection.objects.link(c);s.camera=c;s.view_settings.view_transform='AgX';s.render.filepath=B+ad;bpy.ops.render.render(write_still=True)
def zemin():
    bpy.ops.mesh.primitive_plane_add(size=80);o=bpy.context.object;m=bpy.data.materials.new('z');m.use_nodes=True;m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.28,.2,.12,1);o.data.materials.append(m);return o
