# Tiến độ

Ghi mục mới lên trên cùng. Mỗi mục: ngày, làm gì, bằng chứng, việc tiếp theo.

## 27/12/2026: dựng xong 276 món, lấy giọng từ xalo2097

- Tải mẫu miễn phí từ Kenney, Poly Haven, ambientCG, NASA, Solar System Scope, ESA, PaleoDEM. Danh sách `data/nguon-mau.json`, mã khóa `data/nguon-mau.khoa.json`.
- Dựng khung vẽ `khung/` và 276 món `tai-san/`. Lệnh vẽ cả loạt báo `Xong 276 món, hỏng 0`. Ảnh: `docs/bang-anh/`.
- Nguồn tính lại theo tệp thật sự mở: 144 món tự dựng, 101 lấy rồi sửa, 31 lấy sẵn (con số đoán trước đó là 57, 111, 108). Bộ Quaternius tải về nhưng cuối cùng không dùng.
- Sửa một lỗi gốc: các vật liệu khác tham số dùng nhầm chung shader, làm biển động thành phẳng khi vẽ chung nhiều món.
- Giọng: chép bộ `voice_director` và 25 giọng của xalo2097, thêm 14 vai cho kênh, viết `giong/doc.py`.
- Chụp thêm giấy phép: kho 3D của NASA, PaleoDEM, Natural Earth, Be Vietnam Pro, OpenGameArt.
- Chưa làm: 12 nhạc nền, 48 tiếng động, xem chuyển động liền mạch của từng món.

**Chờ chủ kênh:** chọn giọng người kể trong 6 giọng thử; xem lại bản đồ Việt Nam (DH11).

**Việc tiếp theo:** viết trọn kịch bản VT-011, chủ kênh duyệt lời, thu giọng, dựng thử một phút đầu.

## 27/12/2026: đếm lại tài sản, tính cả kho 3D bên ngoài

- Bản trước chỉ tính đồ của NASA nên ghi nhầm 226 thứ là tự dựng. Đã soát thêm Kenney, Poly Haven, Quaternius, ambientCG, Sketchfab.
- Kết quả cho 276 thứ để nhìn: 108 lấy sẵn, 111 lấy về rồi sửa, 57 tự dựng.
- Video thử VT-011: 9 lấy sẵn, 9 lấy rồi sửa, 11 tự dựng.
- Chụp thêm giấy phép Kenney, Quaternius, ambientCG; lưu giấy phép three.quarks. Quaternius đã đổi sang giấy phép riêng từ 28/8/2026, cấm phát lại tệp mẫu.
- Mới thấy tên và trang của mẫu, **chưa tải về và chưa xem kỹ từng mẫu**. Riêng 42 thứ dựa vào Sketchfab phải có tài khoản và kiểm quyền từng mẫu.

**Việc tiếp theo:** tải mẫu cho VT-011 và đưa vào thử một cảnh.

## 27/12/2026: đếm tài sản (đã đếm lại ở mục trên)

- Lập danh sách 336 tài sản dùng chung trong `data/tai-san.json`, ghi rõ từng thứ dùng cho video nào.
- Video thử VT-011 cần dựng 23 thứ. Mười video nên làm trước cần 72 thứ.
- Danh sách đếm từ sườn chương, chưa phải từ kịch bản, nên sẽ thay đổi.

## 27/12/2026: chuyển sang 100 video dài 15–30 phút

- Chủ kênh chốt: 100 video dài, mỗi video 15–30 phút. Bản trước ghi nhầm phần lớn là Shorts.
- Thêm sườn 6 chương cho cả 100 video (600 chương), khung kịch bản dài, cách dựng không cần GPU, dàn ý mẫu 20 phút cho VT-011.
- Các ý trong sườn chưa tra nguồn.

**Việc tiếp theo:** viết trọn kịch bản VT-011, chủ kênh duyệt lời, rồi dựng video thử.

## 27/12/2026: dựng nền cho kênh

- Viết `AGENTS.md`, `README.md`, 100 chủ đề, kho hình, công cụ, dàn ý mẫu VT-011.
- Chụp và lưu giấy phép các nguồn trong `docs/giay-phep/`.
- Sửa vài chỗ sai trong bản nghiên cứu: VT-031 (sao gần nhất ở tầm Hà Nội đi Osaka, không phải Tokyo), VT-035 (viên bi rộng 1,8 cm, 9 mm chỉ là bán kính), VT-093 (cách bờ Chile và Peru hơn 400 km, không phải giữa Thái Bình Dương).
- Đã thử vẽ hình "bổ đôi" và "đổi chỗ" bằng Python trên CPU, mỗi hình khoảng 1 giây. Code thử **chưa** đưa vào repo.

