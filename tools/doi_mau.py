"""Đổi mẫu .blend sang .glb gọn, ghi vào tai-ve/doi/*.glb. Cần: pip install bpy (Blender 5).
Chạy: python3 tools/doi_mau.py [tên]   Mã nhúng trong tệp .blend luôn bị tắt."""
import sys
from pathlib import Path

import bpy

VE = Path(__file__).resolve().parent.parent / "tai-ve"
RA = VE / "doi"


def sach():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def mo(f):
    bpy.ops.wm.open_mainfile(filepath=str(f), use_scripts=False, load_ui=False)


def xuat(ten, dong=True):
    f = RA / f"{ten}.glb"
    bpy.ops.export_scene.gltf(filepath=str(f), export_format="GLB", export_apply=not dong, export_animations=dong, export_image_format="JPEG", export_jpeg_quality=85, export_yup=True, export_cameras=False, export_lights=False)
    print("ĐƯỢC", ten, round(f.stat().st_size / 1e6, 1), "MB", "động tác:", [a.name for a in bpy.data.actions][:12], "tam giác:", sum(len(o.data.polygons) for o in bpy.data.objects if o.type == "MESH"))


def curiosity():
    mo(next((RA / "curiosity").rglob("*.blend")))
    for o in [o for o in bpy.data.objects if o.type in ("CAMERA", "LIGHT")]:
        bpy.data.objects.remove(o)
    for o in [o for o in bpy.data.objects if o.type == "MESH" and (o.hide_render or o.name.startswith(("shadow", "_root")) or any(m and ("shadow" in m.name or m.name == "pivot") for m in o.data.materials))]:
        bpy.data.objects.remove(o)  # bóng giả, chốt xoay, cánh tay dự phòng
    for i in bpy.data.images:
        if i.size[0] > 1024:
            i.scale(1024, max(1, int(1024 * i.size[1] / i.size[0])))
    xuat("curiosity", False)


def blend(ten, f, anh=None):
    mo(f)
    for o in [o for o in bpy.data.objects if o.type in ("CAMERA", "LIGHT")]:
        bpy.data.objects.remove(o)
    if anh:
        im = bpy.data.images.load(str(anh))
        for m in bpy.data.materials:
            m.use_nodes = True
            nt = m.node_tree
            b = next((n for n in nt.nodes if n.type == "BSDF_PRINCIPLED"), None)
            if b:
                t = nt.nodes.new("ShaderNodeTexImage")
                t.image = im
                nt.links.new(t.outputs[0], b.inputs["Base Color"])
    xuat(ten)


VIEC = {
    "curiosity": curiosity,
    "albertosaurus": lambda: blend("albertosaurus", VE / "oga/albertosaurus/albertosaurus.blend", VE / "oga/albertosaurus/albertosaurustexture.png"),
    "apatosaurus": lambda: blend("apatosaurus", VE / "oga/apatosaurus/apatosaurus1.blend", VE / "oga/apatosaurus/ApatosaurusTexture.png"),
    "pterosaur": lambda: blend("pterosaur", next((VE / "oga/low-spec-pterosaur").rglob("*.blend"))),
    "triceratops": lambda: blend("triceratops", next((VE / "oga/low-spec-triceratops").rglob("*.blend"))),
}
if __name__ == "__main__":
    for k in sys.argv[1:] or VIEC:
        try:
            VIEC[k]()
        except Exception as e:
            print("HỎNG", k, repr(e)[:300])
