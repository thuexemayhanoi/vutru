# AGENTS.md: kênh vũ trụ

Hướng dẫn cho mọi AI làm việc trong repo này. Đọc hết tệp này trước khi làm, rồi đọc `docs/TIEN_DO.md` để biết đang ở đâu.

## 1. Kênh này là gì

Chủ kênh chốt công thức: **viễn tưởng, tư duy ngược, hài hước, kèm khoảng 20% kiến thức vũ trụ.**

Chủ kênh chốt định dạng: **100 video dài, mỗi video 15–30 phút, khung ngang 16:9.** Không làm Shorts, trừ khi chủ kênh bảo.

| Phần | Khoảng | Nghĩa là |
|---|---|---|
| Giả sử và câu chuyện | 80% | Một câu hỏi điên rồ, diễn biến bất ngờ, chuyện đời thường Việt Nam |
| Kiến thức thật | 20% | Mỗi chương một đến hai sự thật đúng, có số, lồng vào diễn biến. Video 20 phút thì cộng lại khoảng 4 phút |

**Không làm kiểu giảng bài.** Chủ kênh đã nói rõ điều này. Người xem phải thấy như đang nghe bạn kể chuyện lạ, xong mới nhận ra mình vừa học được gì.

## 2. Luật bắt buộc

1. **Không tốn tiền.** Chỉ dùng công cụ, kho hình và hạn mức miễn phí. Không gọi API trả phí. Việc nào có thể tốn tiền thì dừng lại hỏi.
2. **Kiến thức phải đúng.** Tra lại nguồn gốc cho từng con số trước khi thu giọng, kể cả mục đã ghi *chắc* trong danh sách. Không tra được thì bỏ câu đó.
3. **Giả thuyết phải nói là giả thuyết.** Mục ghi *giả thuyết* thì trong lời đọc phải có "có thể", "có nghiên cứu cho rằng" hoặc tương tự.
4. **Chỉ dùng hình có giấy phép cho kiếm tiền.** Xem `docs/GIAY_PHEP.md`. Nguồn chưa có trong đó thì thêm vào, chụp trang giấy phép rồi mới dùng.
5. **Không chép.** Không lấy lời, tiêu đề, thumbnail hay cảnh của kênh khác, dù là để tham khảo. Mục có dấu ★ thế giới làm nhiều rồi, phải có góc riêng.
6. **Không đăng YouTube** khi chủ kênh chưa ra lệnh đăng.
7. **Không đưa vào Git:** video, âm thanh thành phẩm, tệp mẫu 3D tải về, khóa, mật khẩu, liên kết riêng tư. Repo này công khai, và có kho cấm phát lại tệp mẫu.
8. **Không báo "xong" khi chưa có bằng chứng:** lệnh đã chạy, ảnh cắt từ video, kết quả đo.
9. **Không nêu tên giọng đọc máy hay tên người dẫn trong lời đọc.** Giọng máy hay tự chèn tên vào.
10. Không vẽ hay nhái nhân vật, cảnh phim, logo có bản quyền. Nhắc tên phim trong lời đọc thì được, dùng cảnh phim thì không.

## 3. Viết kịch bản

### Khung một video 15–30 phút

| Phần | Độ dài | Việc phải làm |
|---|---|---|
| Mở | 60–90 giây | Vào thẳng câu hỏi. Nói hộ điều người xem đoán, bảo là sai, rồi hé một cảnh sốc nhất của phim. Không chào, không giới thiệu kênh |
| Chương 1 đến 6 | mỗi chương 2,5–4 phút | Mỗi chương là một câu hỏi con: *đoán → lật → kiến thức → chỗ cười → câu hỏi kéo sang chương sau* |
| Chốt | 60–90 giây | Trả lời trọn câu hỏi ở tiêu đề, một cú hài nối lại với đoạn mở, rồi một câu hỏi cho người xem bình luận |

Sườn 6 chương của từng video đã có trong `data/chu-de.json`, mục `chuong`. Đó là gợi ý để bắt đầu, chưa phải kịch bản, và **các ý trong sườn chưa được tra nguồn**.

**Độ dài lời đọc.** Giọng thử đọc khoảng 4,6 tiếng mỗi giây khi nói liền. Tính cả chỗ nghỉ và cảnh không lời thì khoảng 3,7 tiếng mỗi giây:

| Video | Lời đọc cần viết |
|---|---|
| 15 phút | khoảng 3.300 tiếng |
| 20 phút | khoảng 4.400 tiếng |
| 30 phút | khoảng 6.600 tiếng |

### Giữ người xem suốt 20 phút

- Leo thang: chương sau phải lạ hơn hoặc nguy hơn chương trước.
- Cứ 60–90 giây có một thứ mới: câu hỏi, con số, cảnh lạ hoặc chỗ cười.
- Cài một câu hỏi từ đầu phim, để tới cuối mới trả lời.
- Có một nhân vật đi xuyên phim, ví dụ một người Hà Nội bình thường phải sống qua chuyện đó. Nhân vật phải là tự nghĩ ra.
- Không kéo dài cho đủ phút. Hết chuyện hay thì dừng, miễn là trên 15 phút.

### Nên và không nên

| Không nên | Nên |
|---|---|
| "Sao Thổ là hành tinh thứ sáu tính từ Mặt Trời" | "Trước mặt Mặt Trăng giờ là Sao Thổ, nặng gấp 95 lần" |
| "Hôm nay chúng ta sẽ tìm hiểu về…" | "Đố bạn, ai toang trước?" |
| "Do lực hấp dẫn tăng lên đáng kể" | "Muốn không rơi, nó phải bay nhanh gấp mười" |
| Kể năm con số liền nhau | Một con số, kèm một so sánh ai cũng hình dung được |

- Câu ngắn, từ thường ngày.
- Hài lấy từ đời sống Việt Nam: Tết, chợ, kẹt xe, trả góp, mẹ mắng. Không đùa về tôn giáo, chính trị, vùng miền, ngoại hình, thảm họa có thật.
- Mỗi video phải khác nhau thật sự về diễn biến và cách dựng. YouTube không cho kiếm tiền từ loạt video cùng một khuôn.
- Tiêu đề là câu hỏi, dưới 70 ký tự, và video phải trả lời đúng câu đó.

Bài mẫu: `docs/KICH_BAN_MAU.md`.

## 4. Hình và âm thanh

- **Ba nguồn hình, theo thứ tự ưu tiên:** cảnh thật của NASA và các đài thiên văn; hình 3D từ bản đồ hành tinh thật và mẫu miễn phí; ảnh AI cho cảnh không ai quay được.
- **Xem kho mình trước.** 276 món đã dựng, ảnh ở `docs/bang-anh/`, cách gọi ở `docs/CACH_DUNG.md`. Thiếu thì tìm mẫu miễn phí trong `docs/KHO_HINH.md`, không có nữa mới tự dựng. Dựng xong thì thêm vào `tai-san/` và `data/tai-san.json`.
- **Phim có Trái Đất** phải ghi nguồn Solar System Scope (CC BY 4.0) và PaleoDEM của Scotese và Wright (CC BY 4.0). Món nào dùng tệp nào xem `data/tep-tung-mon.json`.
- **Nhân vật và sinh vật phải là của mình.** Dựng xong mà thấy giống nhân vật, linh vật của hãng nào thì sửa.
- **Tắt tiếng gốc của video NASA.** Một số video có nhạc mua bản quyền, chỉ phần hình là dùng tự do.
- **Cắt bỏ logo NASA, miếng vá nhiệm vụ và người nhận ra được**.
- **ESA/Webb, ESA/Hubble và ESO:** nguồn phải hiện *trong video*, chữ trên hình hoặc bảng nguồn ở cuối. Chỉ ghi trong mô tả là không đủ.
- Cảnh dựng thì ghi chữ nhỏ "Hình minh họa CGI". Hành tinh vẽ sai tỷ lệ thì ghi "không đúng tỷ lệ".
- Cảnh AI hoặc CGI trông như thật mà không có thật: bật khai báo nội dung AI khi đăng.
- Không để hình chớp nháy quá 3 lần mỗi giây.

## 5. Quy trình một video

Làm từng video một. Mỗi video một thư mục `video/VT-0xx/`.

| Bước | Việc | Tệp để lại |
|---|---|---|
| 1 | Đọc mục VT-0xx trong `data/chu-de.json`, tra lại số liệu bằng nguồn gốc | `nguon.md`: từng câu kiến thức, đường dẫn, ngày tra |
| 2 | Tính lại các con số tự tính bằng code, ghi rõ giả định | `tinh.py` nếu có |
| 3 | Viết kịch bản đủ 6 chương theo khung ở mục 3 | `kich-ban.md` |
| 4 | **Đưa chủ kênh duyệt lời** trước khi thu giọng | |
| 5 | Thu giọng bằng `giong/doc.py`, dùng nhận dạng giọng nói soát lại từng câu | `loi.json` |
| 6 | Vẽ thử vài khung hình lớn nhất, xem tận mắt rồi mới dựng cả phim | |
| 7 | Dựng hình, phụ đề, nhạc, tiếng động | code của video |
| 8 | Kiểm tra theo mục 6 | `kiem-tra.md` |
| 9 | Gửi MP4 cho chủ kênh **trong chat**, kèm tiêu đề, mô tả, thẻ, thumbnail, phụ đề | `dang.json`, `phu-de.srt` |
| 10 | Đổi `trang_thai` trong JSON, chạy lại công cụ tạo bảng, ghi `docs/TIEN_DO.md`, commit và push | |

Thông số kỹ thuật:

| | |
|---|---|
| Khung hình | 1920×1080, ngang 16:9 |
| Tốc độ | 30 khung mỗi giây |
| Định dạng | MP4, H.264, AAC |
| Âm lượng | −14 LUFS, đỉnh không quá −1,5 dBTP |
| Kèm theo | phụ đề SRT, thumbnail 1280×720, mốc chương để dán vào mô tả |

### Dựng 20 phút mà máy không cần GPU

Video 20 phút là 36.000 khung hình, nên không thể vẽ 3D nặng cho cả phim.

- **Trộn ba loại cảnh**, gợi ý: khoảng 1/3 cảnh thật NASA, 1/3 hình 3D, 1/3 ảnh tĩnh có máy quay chuyển động. Không giữ một hình quá 8 giây.
- **Đo trước khi dựng:** vẽ thử 30 khung, nhân lên cả phim. Quá 3 giờ thì làm cảnh đơn giản hơn.
- **Chia khúc:** mỗi chương thành nhiều tệp ngắn cùng thông số, dựng xong khúc nào lưu khúc đó, rồi nối bằng FFmpeg không nén lại. Hỏng một khúc thì chỉ làm lại khúc đó.
- **Làm kho cảnh dùng lại** theo `docs/TAI_SAN.md`. Trước khi dựng thứ gì, xem trong đó đã có chưa. Dùng lại mẫu dựng thì được, nhưng góc máy và diễn biến phải khác, để không thành loạt video cùng khuôn.

### Thứ tự làm 100 video

Đề xuất, chủ kênh chưa chốt: làm trọn **1 video thử** (VT-011), chủ kênh xem và sửa. Sau đó làm 4 video tiếp trong danh sách *nên làm trước*, đăng, xem số liệu 7–14 ngày rồi mới làm hàng loạt.

## 6. Kiểm tra trước khi giao

- [ ] Mỗi câu kiến thức có nguồn trong `nguon.md`, đã mở ra đọc
- [ ] Câu trả lời khớp với tiêu đề
- [ ] Mục *giả thuyết* đã nói rõ là giả thuyết
- [ ] Dài từ 15 đến 30 phút
- [ ] Phần kiến thức khoảng 20%, không có đoạn nào nghe như giảng bài
- [ ] Không có đoạn nào quá 90 giây mà không có gì mới
- [ ] Mọi hình, nhạc, tiếng động có trong `docs/GIAY_PHEP.md`; nguồn đã ghi đúng chỗ
- [ ] Không còn logo NASA, không còn mặt người nhận ra được
- [ ] Nghe hoặc nhận dạng lại giọng: không sai chữ, không lọt tên giọng máy
- [ ] Đã xem ảnh cắt cách đều 10 giây cho cả phim, và mọi chỗ có chữ
- [ ] `ffprobe` đúng khung hình, tốc độ, thời lượng; giải mã cả tệp không lỗi
- [ ] Đo âm lượng trên tệp MP4 cuối

Lệnh đo:

```bash
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,duration -of compact video.mp4
ffmpeg -v error -i video.mp4 -f null -            # không in gì là tốt
ffmpeg -hide_banner -i video.mp4 -af loudnorm=print_format=summary -f null - 2>&1 | tail -12
```

## 7. Tài liệu và công cụ trong repo

| Tệp | Dùng khi |
|---|---|
| `data/chu-de.json` | Nguồn gốc của 100 chủ đề. Sửa ở đây |
| `data/giay-phep.json` | Nguồn gốc của bảng giấy phép. Sửa ở đây |
| `data/tai-san.json` | Nguồn gốc của danh sách tài sản. Dựng xong thứ gì thì đổi `trang_thai` thành `đã có` và ghi đường dẫn |
| `docs/CACH_DUNG.md` | Cài máy mới, vẽ thử, gọi 276 món trong cảnh, tốc độ vẽ, chỗ còn yếu |
| `khung/`, `tai-san/` | Khung vẽ và 276 món |
| `giong/` | Giọng 14 vai, 25 giọng từ xalo2097, công cụ đọc |
| `data/nguon-mau.json` | Danh sách mẫu tải về, `tools/tai_mau.py` tải |
| `data/tep-tung-mon.json` | Từng món mở những tệp nào. Thêm hay sửa món thì chạy lại `node khung/ve.mjs TT MC TR DV PT NV BC HU DH --nguon data/tep-tung-mon.json` |
| `tools/tao_tai_lieu.py` | Sinh lại `docs/CHU_DE.md`, `docs/GIAY_PHEP.md` và `docs/TAI_SAN.md` từ các tệp JSON |
| `tools/chup_giay_phep.py` | Chụp trang giấy phép, có ghi địa chỉ và giờ chụp |
| `docs/giay-phep/` | Ảnh chụp và văn bản giấy phép. Không xóa, vì đây là bằng chứng |

Không sửa tay ba tệp `docs/CHU_DE.md`, `docs/GIAY_PHEP.md` và `docs/TAI_SAN.md`.

## 8. Tình trạng (27/12/2026)

- Đã có: luật, 100 chủ đề, bảng giấy phép, sườn 6 chương cho cả 100 video, dàn ý mẫu VT-011, khung vẽ 3D, 276 món để nhìn, giọng 14 vai.
- **Chưa có:** 60 thứ để nghe (12 nhạc nền, 48 tiếng động), giọng người kể đã duyệt, code ghép cảnh thành phim, video nào.
- Một số con số trong danh sách được tính lại ngày 27/12/2026 (VT-011, 012, 022, 023, 031, 035, 036, 039, 040, 059, 093, 095). Phần còn lại lấy từ báo cáo nghiên cứu và **chưa mở lại từng nguồn**. Các ý trong sườn 6 chương cũng chưa tra.

## 9. Chờ chủ kênh chốt

Chưa chốt thì hỏi, đừng tự quyết:

1. Tên kênh và ảnh đại diện
2. Giọng đọc: chọn một giọng dùng cho cả kênh
3. Có làm 1 video thử rồi mới làm tiếp không
4. Lịch đăng

Đã chốt: 100 video dài, mỗi video 15–30 phút (27/12/2026).
