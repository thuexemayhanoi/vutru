# Cách dùng kho 276 món

Mọi thứ vẽ bằng three.js trên CPU, không cần card đồ họa. Ảnh từng món: `docs/bang-anh/`. Danh sách và nguồn: [TAI_SAN.md](TAI_SAN.md).

## Chuẩn bị trên máy mới

Mẫu tải về không nằm trong Git (vài GB, có kho cấm phát lại). Chạy lần lượt:

```bash
npm install
pip install playwright pillow numpy opencv-python h5py bpy py7zr && playwright install chromium
python3 tools/tai_mau.py        # tải mẫu theo data/nguon-mau.json vào tai-ve/
python3 tools/chuan_bi.py       # làm bản đồ hành tinh vào tai-ve/dung/
python3 tools/doi_mau.py curiosity   # đổi xe Curiosity từ Blender sang GLB
```

Mã SHA-256 của từng gói nằm trong `data/nguon-mau.khoa.json` để biết kho gốc có đổi tệp không. Quy trình này mới chạy trên một máy, chưa thử cài lại từ đầu trên máy khác.

## Vẽ thử

```bash
node khung/ve.mjs BC01                          # một món, ảnh ra out/xem/
node khung/ve.mjs TT DV                         # cả nhóm
node khung/ve.mjs HU01 --luc 0.1,0.6,2          # vài thời điểm
node khung/ve.mjs BC01 --may 2,1.4,4,0,1,0,40   # tự đặt máy: vị trí, điểm nhìn, góc mở
node khung/ve.mjs HU06 --clip 6 --kho 1920x1080 # clip MP4 6 giây
python3 tools/bang_anh.py BC 7 280              # ghép ảnh trong out/xem/ thành bảng
```

## Dùng trong một cảnh phim

Mỗi món là một hàm trả về hình và hàm `cap(t)`. Mọi chuyển động tính thẳng từ giây `t`, nên vẽ khung nào trước cũng được, chia khúc ra vẽ rồi nối lại vẫn khớp.

```js
import { quanTraDa, vom } from '../tai-san/bc.js';
import { bangLan, no } from '../tai-san/hu.js';
import { phuDe, theChuong } from '../tai-san/dh.js';

export default { CANH01: async () => {
  const quan = quanTraDa(), bang = bangLan(quan);          // băng bò lên mọi vật trong nhóm
  return { g: quan, cap: (t) => { quan.cap(t); bang(t); },  // g: hình, cap: chuyển động
    may: { tu: [0.7, 1.5, 4], nhin: [0, 0.6, 0], fov: 42 }, // máy quay
    sang: 'chieu', nen: '#b8c8d4',
    phu: (x, W, H, t) => theChuong(x, W, H, t, { so: 1, ten: 'Trời mát thế' }) }; } };
```

- `sang`: `vu-tru`, `tau`, `studio`, `ngay`, `chieu`, `dem`, `nha`, `trang`, `khong`.
- `nen`: `'sao'`, `'studio'`, một màu, hoặc `null` khi cảnh có vòm trời riêng.
- Nhân vật: `n.dang({...})` đổi dáng, `ngoiLen(n, cao)` cho ngồi, `di(n, t)` cho đi, `n.c.noi` là độ há miệng 0 tới 1.

| Tệp | Có gì hay dùng lại |
|---|---|
| `tai-san/tt.js` | `traiDat` (đổi được mực nước, băng, độ nóng, mây), `hanhTinh`, `saoTho`, `ngoiSao`, `hoDen`, `loSau` |
| `tai-san/mc.js` | `boDoi`, `matCat`, bảng lớp `LOP` |
| `tai-san/nv.js` | `nguoi` và 22 vai dựng sẵn |
| `tai-san/bc.js` | `vom` (trời), `matNuoc`, `mayDay` (mây đặc), `nhaOng`, `quanTraDa`, `datTrang` |
| `tai-san/hu.js` | `no`, `bangLan`, `bienDang`, `mua`, `tiaSet`, `songThan`, `matNut`, `cucQuang`, `sao3che` |
| `tai-san/dh.js` | 18 mẫu đồ họa: `theChuong`, `phuDe`, `saiRoi`, `bangNguon`, `biaPhim`, `banDoVN`… |

## Vẽ mất bao lâu

Đo ngày 27/12/2026 trên máy 2 nhân, Full HD, tính cả lúc nạp:

| Cảnh | Một khung |
|---|---|
| Nhân vật, đồ vật | 0,3 đến 0,5 giây |
| Hành tinh, phố Hà Nội, đồ họa | 0,8 đến 1 giây |
| Nổ | 1,9 giây |
| Mây đặc (BC18, BC20, BC21, BC22, HU12, HU27) | **13,5 giây** |

Phim 20 phút có khoảng 12.000 khung 3D (một phần ba phim), tức khoảng 3 giờ. Cảnh mây đặc thì vẽ ở 960×540 rồi phóng lên, hoặc quay ngắn.

## Chỗ còn yếu

- Nhân vật kiểu búp bê, tay chân nối khớp thấy rõ. Miệng mới há theo độ lớn của tiếng, chưa có khẩu hình từng âm.
- BC27 (sát sao neutron) có vân lượn ở mặt đất xa. BC08, HU24 ban đêm nên người chỉ thấy bóng.
- Tháp Rùa và cầu Long Biên dựng theo dáng chung, không đo từ bản vẽ.
- Mẫu tàu của NASA có thể có logo hoặc chữ trên thân. Phải soát từng cảnh trước khi xuất phim.
- Bản đồ Việt Nam (DH11) ghi Hoàng Sa, Trường Sa bằng chấm to hơn thật. Chủ kênh phải xem lại trước khi dùng.
- Mới xem ảnh tĩnh của từng món. Chưa xem chuyển động liền mạch của phần lớn món.
