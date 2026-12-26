# Công cụ viết code

Tất cả miễn phí. Phiên bản và giấy phép lấy từ PyPI và npm ngày 27/12/2026, văn bản gốc lưu trong `docs/giay-phep/van-ban/`.

## Nên dùng

| Việc | Công cụ | Bản | Giấy phép | Cần GPU |
|---|---|---|---|---|
| Vẽ hình 3D trong trình duyệt | three.js | 0.188.0 | MIT | không bắt buộc |
| Lửa, khói, bụi, mưa | three.quarks | 0.18.0 | MIT | không bắt buộc |
| Quả địa cầu | three-globe | 2.45.7 | MIT | không bắt buộc |
| Trang HTML thành MP4 | HyperFrames | 0.10.75 | Apache-2.0 | không |
| Sơ đồ, hoạt hình số | Manim | 0.22.1 | MIT | không |
| Mô phỏng quỹ đạo (VT-011, VT-067) | REBOUND | 5.2.5 | GPL-3.0 | không |
| Vị trí hành tinh theo ngày | Skyfield | 1.55 | MIT | không |
| Quỹ đạo tàu thật | SpiceyPy | 8.4.0 | MIT | không |
| Tính toán thiên văn | Astropy | 8.0.3 | BSD-3 | không |
| Giọng đọc tiếng Việt | VieNeu-TTS | 3.9.2 | Apache-2.0 | không |
| Phụ đề, soát lời đọc | faster-whisper | 1.2.1 | MIT | không |
| Cắt ghép, đo âm lượng | FFmpeg | có sẵn trên máy | LGPL/GPL | không |
| Dựng 3D nặng | Blender | bản mới nhất | GPL | không, nhưng chậm |

## Khi cần ảnh hoặc video AI

| Mô hình | Giấy phép | Ghi chú |
|---|---|---|
| Z-Image Turbo | Apache-2.0 | ảnh, cần khoảng 16 GB bộ nhớ GPU |
| FLUX.1 schnell | Apache-2.0 | ảnh. Đừng nhầm với bản *dev* |
| Qwen-Image | Apache-2.0 | ảnh |
| Wan 2.2 TI2V-5B | Apache-2.0 | video ngắn từ chữ hoặc ảnh |
| Depth Anything V2 Small | Apache-2.0 | làm ảnh tĩnh có chiều sâu, chạy được trên CPU |

Chỗ chạy GPU miễn phí, theo báo cáo nghiên cứu, **kiểm lại trước khi dùng**: Kaggle khoảng 30 giờ mỗi tuần; Hugging Face ZeroGPU khoảng 5 phút mỗi ngày cho tài khoản miễn phí.

## Dùng được nhưng có điều kiện

- **DepthFlow** (AGPL-3.0): dựng video thì được. Sửa mã rồi mở thành dịch vụ web thì phải công khai mã.
- **Remotion** (giấy phép riêng): miễn phí cho cá nhân và công ty tới 3 người.
- **Piper** (GPL-3.0): giọng dự phòng. Mỗi giọng có giấy phép riêng, phải xem.
- **Motion Canvas** (MIT): bản mới nhất từ 12/2024, ít cập nhật.

## Không dùng

- FLUX.1 dev và Depth Anything V2 Base, Large: cấm thương mại.
- Sáu giọng VieNeu v2 cũ (Binh, Tuyen, Vinh, Doan, Ly, Ngoc): phi thương mại.
- Mọi repo không ghi giấy phép.

## Chưa kiểm

Celestia, Stellarium, OpenSpace, Gaia Sky, BlenderGIS: chưa mở được trang giấy phép trên GitHub. Cần thì kiểm rồi thêm vào `data/giay-phep.json`.

## Cách ghép

1. Tính quỹ đạo và số liệu bằng Python (REBOUND, Skyfield).
2. Thu giọng bằng VieNeu-TTS, soát bằng faster-whisper, lấy mốc thời gian từng chữ.
3. Dựng cảnh theo mốc đó: bản đồ hành tinh thật, máy quay chuyển động, xen cảnh NASA.
4. Ghép phụ đề, nhạc, tiếng động bằng FFmpeg.
5. Đo và xem lại theo mục 6 của `AGENTS.md`.
