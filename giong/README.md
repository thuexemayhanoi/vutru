# Giọng đọc

Lấy từ repo `thuexemayhanoi/xalo2097` (bản c88ba68) theo yêu cầu của chủ kênh ngày 27/12/2026, thêm 14 vai cho kênh này. Tất cả chạy trên CPU, miễn phí.

| Tệp | Là gì |
|---|---|
| `giong.json` | 14 vai của kênh vũ trụ, 16 cảm xúc, và 25 giọng nhân vật chép từ xalo2097 |
| `doc.py` | Đọc kịch bản nhiều vai: ra WAV, MP3, mốc giờ, phụ đề |
| `thu-vai.txt` | Mỗi vai một câu để nghe thử |
| `voice_director/` | Bộ đạo diễn giọng của xalo2097, chép nguyên. Có hướng dẫn và giấy phép riêng bên trong |

```bash
~/.vieneu-tts/venv/bin/python giong/doc.py giong/thu-vai.txt -o out/giong/thu
```

Cần cài VieNeu-TTS trước, và FFmpeg có `rubberband`.

Kịch bản, mỗi dòng một câu:

```
CHÚ BẢY {vui}: Trà đá năm nghìn.
[nghỉ 0.6]
EM BÉ {tò mò}: Sao Mặt Trăng không rơi ạ?
```

- **Người kể chuyện chưa chốt.** `nguoi_ke` trong `giong.json` đang để trống, chờ chủ kênh chọn trong 6 giọng thử.
- Viết số thành chữ. Không cho tên giọng máy vào lời đọc.
- Đã cho máy nghe lại 14 câu thử: 9 câu nghe đúng gần hết. Bà ngoại, shipper, kỹ sư điên, lính cứu hỏa và Mặt Trời bị nghe sai vài chữ, cần tai người nghe lại.
- 25 giọng đều là giọng có sẵn của VieNeu-TTS v3 Turbo (Apache-2.0) đã chỉnh cao độ, nhịp, độ khàn. Không phải giọng người thật thu âm.
- Không đưa tệp âm thanh vào Git.
