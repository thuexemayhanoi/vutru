# Kho hình và âm thanh

Chỉ ghi những nguồn dùng được cho kênh. Giấy phép và ảnh chụp bằng chứng: [GIAY_PHEP.md](GIAY_PHEP.md).

## 1. NASA Image and Video Library

Kho lớn nhất, có API, không cần khóa: <https://images.nasa.gov>

```bash
# Tìm video theo từ khóa tiếng Anh
curl -s "https://images-api.nasa.gov/search?media_type=video&q=titan" \
 | python3 -c "import json,sys; [print(i['data'][0]['nasa_id'],'|',i['data'][0]['title']) for i in json.load(sys.stdin)['collection']['items'][:20]]"

# Lấy danh sách tệp của một video (đuôi ~orig, ~large, ~medium, ~small, ~mobile)
curl -s "https://images-api.nasa.gov/asset/GSFC_20181002_SMBH_m13043_Simulation" \
 | python3 -c "import json,sys; [print(x['href']) for x in json.load(sys.stdin)['collection']['items']]"
```

Mã có dấu cách hoặc ký tự lạ thì phải mã hóa bằng `urllib.parse.quote`.

Số video tìm thấy ngày 27/12/2026, gồm cả họp báo và phỏng vấn nên cảnh dùng được ít hơn:

| Từ khóa | Số video | Hợp với |
|---|---|---|
| rocket launch | 1.465 | cảnh phóng |
| Artemis II | 529 | Mặt Trăng, tàu Orion |
| spacewalk | 381 | ngoài trạm ISS (cẩn thận người nhận ra được) |
| Perseverance rover | 118 | mặt đất Sao Hỏa |
| James Webb | 111 | kính Webb |
| asteroid Bennu | 89 | tiểu hành tinh |
| apollo lunar | 78 | Mặt Trăng |
| Sun SDO | 61 | Mặt Trời |
| Ingenuity helicopter | 54 | trực thăng Sao Hỏa |
| black hole | 51 | hố đen, phần lớn là mô phỏng |
| Earth views ISS | 28 | Trái Đất từ quỹ đạo |
| parker solar probe | 25 | VT-091 |
| Saturn, Voyager, Jupiter | 10 đến 13 mỗi thứ | ít cảnh quay, phải thêm ảnh tĩnh và mô phỏng |
| DART impact | 12 | VT-097 |
| titan cassini | 9 | VT-041, VT-042 |

Video đã xem thử vài khung hình (chưa xem trọn từ đầu đến cuối):

| Mã NASA | Có gì |
|---|---|
| `jsc2021m000138_4K_Earth_Views_Extended_Cut_for_Earth_Day_ 2021_210422-4KMP4` | Trái Đất 4K từ ISS, gần 53 phút |
| `GSFC_20150211_SDO_m11742_Year5` | Mặt Trời phun lửa, rất đẹp |
| `GSFC_20181002_SMBH_m13043_Simulation` | Hai hố đen xoáy vào nhau, mô phỏng |
| `jsc2024m000168-Additional_Views_of_Hurricane_Helene_from_the_International_Space_Station` | Bão Helene từ ISS |
| `GSFC_20201008_M13729_BennuTour` | Bay quanh tiểu hành tinh Bennu, dựng từ dữ liệu thật |
| `GSFC_20180313_Jupiter_m12878_GreatRedSpot` | Vết Đỏ Lớn, dựng từ ảnh thật |
| `GSFC_20121025_Saturn_m11038_Storm` | Sao Thổ và tàu Cassini, có đoạn phỏng vấn phải cắt |
| `JPL-20210425-TECHf-0002-Ingenuity Third Flight` | Trực thăng bay trên Sao Hỏa, có đoạn trong phòng điều khiển phải cắt |
| `JPL-20210222-M2020f-0001-Perseverance Rover’s Descent and Touchdown on Mars` | Hạ cánh Sao Hỏa nhìn từ tàu |
| `KSC-20230507-MH-RLS01-TROPICS_Rocket_Launch-Rocket_Lab-WON_3330130` | Phóng tên lửa. Do Rocket Lab quay, phải kiểm quyền trước |

## 2. NASA Scientific Visualization Studio

Mô phỏng và bản đồ chất lượng cao: <https://science.nasa.gov/svs/>. API cũ đã bỏ, phải mở từng trang.

Tệp đã thử tải được ngày 27/12/2026:

| Tệp | Dùng làm gì |
|---|---|
| <https://svs.gsfc.nasa.gov/vis/a000000/a002900/a002915/bluemarble-2048.png> | Bề mặt Trái Đất, 2048×1024 |
| <https://assets.science.nasa.gov/content/dam/science/cds/svs/a000000/a004700/a004720/lroc_color_2k.jpg> | Bề mặt Mặt Trăng, 2048×1024 |
| <https://assets.science.nasa.gov/content/dam/science/cds/svs/a000000/a004700/a004720/lroc_color_16bit_srgb_4k.tif> | Bề mặt Mặt Trăng, 4096×2048, 16 bit |
| <https://assets.science.nasa.gov/content/dam/science/cds/svs/a010000/a014500/a014576/14576_BHPlunge_Explainer_1080.mp4> | Rơi vào hố đen, mô phỏng. Có chữ tiếng Anh ở vài đoạn |
| cùng thư mục: `14576_BHPlunge_360_FINAL_4k.mp4`, `14576_BHFlyBy_360_FINAL_4k.mp4` | Bản toàn cảnh 360°, cắt khung tùy ý |

## 3. Bản đồ bề mặt hành tinh: Solar System Scope

Trang: <https://www.solarsystemscope.com/textures/>. Tải thẳng theo mẫu `https://www.solarsystemscope.com/textures/download/<tệp>`. Đã thử được: `8k_saturn.jpg`, `2k_saturn_ring_alpha.png`, `8k_stars_milky_way.jpg`.

Có Mặt Trời, tám hành tinh, Mặt Trăng, mây Trái Đất, vành đai Sao Thổ, nền sao. Ceres, Haumea, Makemake, Eris là bề mặt tưởng tượng, dùng thì phải nói.

## 4. Mẫu 3D tàu vũ trụ: NASA 3D Resources

Trang: <https://science.nasa.gov/3d-resources/>. Đã thấy trang của ISS, Saturn V, tàu đáp Apollo, Voyager, Cassini-Huygens, Rosetta, Dragonfly, Ingenuity, Perseverance, Curiosity, Juno, Galileo, New Horizons, Magellan, Parker, DART, MAVEN, Webb, Hubble, Chandra, SOHO, chảo 70 m, bộ đồ phi hành gia. Chưa thấy Europa Clipper.

Đã thử tải được ngày 27/12/2026: `ingenuity-mars-helicopter` và `apollo-lunar-module` (tệp GLB), `cassini`, `voyager` và `dragonfly` (tệp in 3D, phải tự tô màu). Mẫu nào có logo NASA thì xóa logo trước khi dùng.

## 5. Kho khác

| Kho | Trang | Hợp với |
|---|---|---|
| ESA/Webb | <https://esawebb.org/images/> | thiên hà, tinh vân (VT-038, VT-088) |
| ESA/Hubble | <https://esahubble.org/images/> | thiên hà, cụm sao (VT-063, VT-083) |
| ESO | <https://www.eso.org/public/images/> | sao, ảnh hố đen EHT (VT-077) |
| HiRISE | <https://www.uahirise.org> | mặt đất Sao Hỏa siêu nét |
| Chandra | <https://chandra.si.edu/sound/> | âm thanh từ dữ liệu (VT-078) |
| Poly Haven | <https://polyhaven.com> | ánh sáng, đất đá, chất liệu cho cảnh 3D |
| Freesound | <https://freesound.org> | tiếng động, chỉ lấy tệp CC0 hoặc CC BY |
| Kevin MacLeod | <https://incompetech.com> | nhạc nền, ghi nguồn trong mô tả |

## 6. Không dùng

- **ESA trang chính (esa.int):** chỉ cho dùng cá nhân, phi thương mại, trừ ảnh ghi CC BY-SA 3.0 IGO.
- **JAXA:** phải xin phép trước khi dùng cho kinh doanh.
- **SpaceEngine bản thường, shader Shadertoy mặc định:** không cho kiếm tiền.
- **Cảnh phim, game, video của kênh khác.**
