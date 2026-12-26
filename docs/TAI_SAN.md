# Tài sản cần cho 100 video

> File này do `tools/tao_tai_lieu.py` sinh ra từ `data/tai-san.json`. Muốn sửa thì sửa JSON rồi chạy lại lệnh đó.

**Tổng: 336 tài sản dùng chung**, gồm 276 thứ để nhìn và 60 thứ để nghe. Trong 276 thứ để nhìn, 50 thứ lấy sẵn miễn phí, 226 thứ phải tự dựng.

Con số này đếm từ sườn 6 chương, chưa phải từ kịch bản trọn vẹn, nên sẽ thay đổi. Viết xong kịch bản nào thì soát lại danh sách cho video đó.

| Mã | Nhóm | Số lượng | Lấy sẵn | Tự dựng | Chỉ dùng cho 1 video |
|---|---|---|---|---|---|
| TT | Thiên thể: hành tinh, mặt trăng, sao, hố đen, thiên hà | 49 | 27 | 22 | 20 |
| MC | Mặt cắt: bổ đôi ra thấy các lớp bên trong | 11 | 0 | 11 | 6 |
| TR | Trái Đất biến dạng: cùng quả địa cầu nhưng đổi trạng thái | 14 | 0 | 14 | 5 |
| BC | Bối cảnh: nơi câu chuyện xảy ra | 44 | 0 | 44 | 12 |
| NV | Nhân vật: đều tự nghĩ ra, không giống người thật | 23 | 0 | 23 | 4 |
| PT | Tàu, máy, xe: phần lớn có mẫu 3D miễn phí của NASA | 36 | 23 | 13 | 12 |
| DV | Đồ vật: đạo cụ gây cười và so sánh | 46 | 0 | 46 | 26 |
| HU | Hiệu ứng: viết code một lần, dùng nhiều phim | 35 | 0 | 35 | 5 |
| DH | Đồ họa: mẫu chữ và sơ đồ | 18 | 0 | 18 | 1 |
| AN | Nhạc nền: mỗi bản dài 2–4 phút, lặp được | 12 | – | – | 0 |
| AT | Tiếng động: tự tổng hợp bằng code hoặc lấy tệp CC0 | 48 | – | – | 2 |

## Dựng theo thứ tự nào

Không dựng hết một lượt. Làm tới video nào dựng cho video đó, đồ dựng rồi dùng lại cho video sau.

| Thứ tự | Video | Phải dựng mới | Cộng dồn |
|---|---|---|---|
| 1 | VT-011 Trái Đất đổi chỗ Sao Thổ: ai toang trước? | 23 | 23 trên 226 |
| 2 | VT-093 Đào xuyên Trái Đất từ Hà Nội thì ra đâu? | 9 | 32 trên 226 |
| 3 | VT-041 Giữa hồ khí đốt trên Titan, quẹt diêm có nổ? | 8 | 40 trên 226 |
| 4 | VT-091 Vì sao bay vào Mặt Trời khó hơn bay khỏi Hệ Mặt Trời? | 4 | 44 trên 226 |
| 5 | VT-001 Bổ đôi Trái Đất thì hai nửa có trôi đi mãi? | 5 | 49 trên 226 |
| 6 | VT-039 TON 618 đặt vào Hệ Mặt Trời thì to cỡ nào? | 7 | 56 trên 226 |
| 7 | VT-071 Rơi vào hố đen thì chết vì gì trước? | 2 | 58 trên 226 |
| 8 | VT-092 Dội nước vào Mặt Trời thì tắt? | 7 | 65 trên 226 |
| 9 | VT-059 Trên trạm ISS có trọng lực không? | 3 | 68 trên 226 |
| 10 | VT-031 Trái Đất bằng hạt cát thì Mặt Trời ở đâu? | 4 | 72 trên 226 |

Thứ chỉ dùng cho một video thì dựng đơn giản, hoặc thay bằng ảnh AI.

## Phần riêng của từng video

Ngoài kho chung, mỗi video 20 phút cần thêm, tính theo mỗi cảnh khoảng 6 giây:

| Thứ | Một video | 100 video |
|---|---|---|
| Lượt cảnh | khoảng 200 | khoảng 20.000 |
| trong đó: đoạn cảnh thật NASA và đài thiên văn | khoảng 65 | khoảng 6.600 |
| trong đó: cảnh 3D quay từ kho chung | khoảng 65 | khoảng 6.600 |
| trong đó: ảnh tĩnh có máy quay chuyển động | khoảng 65 | khoảng 6.600 |
| Lời đọc | khoảng 4.400 tiếng | khoảng 440.000 tiếng |
| Thumbnail, phụ đề, mô tả | 1 bộ | 100 bộ |

Đề tài Tết và đời thường hầu như không có cảnh NASA, nên phải thêm cảnh 3D và ảnh.

## TT: Thiên thể

| Mã | Tên | Cách có | Dùng cho | Trạng thái |
|---|---|---|---|---|
| TT01 | Trái Đất ban ngày | lấy sẵn | 47 video: 001, 003, 011, 012, 013, 014, 015, 016, 017, 020, 021, 022, 023, 024, 025, 026, 027, 028, 029, 030, 031, 032, 033, 034, 035, 050, 059, 061, 062, 063, 064, 065, 066, 067, 068, 069, 070, 079, 081, 082, 083, 091, 093, 095, 096, 097, 100 | chưa làm |
| TT02 | Trái Đất: mây và đèn đêm | lấy sẵn | 14 video: 001, 011, 012, 017, 020, 021, 023, 024, 025, 027, 050, 066, 069, 082 | chưa làm |
| TT03 | Mặt Trăng | lấy sẵn | 21 video: 001, 003, 011, 012, 016, 020, 021, 031, 032, 035, 045, 053, 054, 056, 057, 060, 068, 081, 094, 095, 100 | chưa làm |
| TT04 | Mặt Trời | lấy sẵn | 20 video: 002, 010, 011, 013, 014, 015, 018, 019, 020, 027, 030, 031, 062, 066, 067, 078, 091, 092, 096, 098 | chưa làm |
| TT05 | Sao Thủy | lấy sẵn | 4 video: 018, 031, 062, 098 | chưa làm |
| TT06 | Sao Kim: lớp mây | lấy sẵn | 6 video: 013, 043, 044, 062, 087, 091 | chưa làm |
| TT07 | Sao Kim: mặt đất | lấy sẵn | 4 video: 013, 043, 044, 087 | chưa làm |
| TT08 | Sao Hỏa | lấy sẵn | 13 video: 007, 014, 024, 028, 046, 051, 054, 056, 057, 058, 078, 089, 099 | chưa làm |
| TT09 | Sao Mộc | lấy sẵn | 10 video: 006, 012, 026, 031, 047, 048, 056, 067, 078, 096 | chưa làm |
| TT10 | Sao Thổ và vành đai | lấy sẵn | 8 video: 004, 011, 016, 017, 031, 037, 041, 078 | chưa làm |
| TT11 | Sao Thiên Vương | lấy sẵn | 2 video: 031, 037 | chưa làm |
| TT12 | Sao Hải Vương | lấy sẵn | 4 video: 031, 037, 039, 067 | chưa làm |
| TT13 | Sao Diêm Vương | lấy sẵn | 4 video: 018, 031, 032, 049 | chưa làm |
| TT14 | Charon | lấy sẵn | 2 video: 032, 049 | chưa làm |
| TT15 | Titan | lấy sẵn | 5 video: 016, 041, 042, 047, 062 | chưa làm |
| TT16 | Europa | lấy sẵn | 3 video: 012, 030, 047 | chưa làm |
| TT17 | Io | lấy sẵn | 1 video: 012 | chưa làm |
| TT18 | Enceladus | lấy sẵn | 1 video: 047 | chưa làm |
| TT19 | Phobos và Deimos | lấy sẵn | 1 video: 051 | chưa làm |
| TT20 | Tiểu hành tinh Bennu, Itokawa | lấy sẵn | 5 video: 026, 061, 064, 096, 097 | chưa làm |
| TT21 | Didymos và Dimorphos | tự dựng | 1 video: 097 | chưa làm |
| TT22 | Nhân sao chổi 67P | tự dựng | 1 video: 009 | chưa làm |
| TT23 | Sao chổi có đuôi | tự dựng | 4 video: 009, 018, 026, 070 | chưa làm |
| TT24 | Vành đai tiểu hành tinh | tự dựng | 1 video: 026 | chưa làm |
| TT25 | Đám mây Oort | tự dựng | 1 video: 070 | chưa làm |
| TT26 | Sao lùn đỏ | tự dựng | 1 video: 015 | chưa làm |
| TT27 | Hành tinh Proxima b | tự dựng | 1 video: 015 | chưa làm |
| TT28 | Betelgeuse | tự dựng | 3 video: 019, 065, 080 | chưa làm |
| TT29 | Mặt Trời về già | tự dựng | 1 video: 062 | chưa làm |
| TT30 | Sao lùn trắng | tự dựng | 2 video: 062, 092 | chưa làm |
| TT31 | Sao lùn nâu | tự dựng | 1 video: 006 | chưa làm |
| TT32 | Sao neutron | tự dựng | 2 video: 008, 040 | chưa làm |
| TT33 | Hệ hai mặt trời | tự dựng | 1 video: 002 | chưa làm |
| TT34 | Hành tinh mồ côi | tự dựng | 1 video: 027 | chưa làm |
| TT35 | Siêu Trái Đất | tự dựng | 1 video: 034 | chưa làm |
| TT36 | Hành tinh kẹo bông | tự dựng | 1 video: 037 | chưa làm |
| TT37 | Hành tinh K2-18b | tự dựng | 1 video: 088 | chưa làm |
| TT38 | Hố đen có đĩa sáng | tự dựng | 7 video: 005, 020, 039, 071, 072, 076, 077 | chưa làm |
| TT39 | Cặp hố đen | lấy sẵn | 2 video: 005, 078 | chưa làm |
| TT40 | Chuẩn tinh TON 618 | tự dựng | 1 video: 039 | chưa làm |
| TT41 | Hố đen tí hon | tự dựng | 2 video: 067, 076 | chưa làm |
| TT42 | Lỗ sâu | tự dựng | 1 video: 075 | chưa làm |
| TT43 | Ngân Hà | lấy sẵn | 5 video: 031, 063, 080, 082, 084 | chưa làm |
| TT44 | Thiên hà Andromeda | lấy sẵn | 1 video: 063 | chưa làm |
| TT45 | Siêu tân tinh và tàn dư | lấy sẵn | 3 video: 008, 019, 065 | chưa làm |
| TT46 | Tinh vân | lấy sẵn | 2 video: 038, 080 | chưa làm |
| TT47 | Thiên hà xa, ảnh Webb | lấy sẵn | 2 video: 038, 080 | chưa làm |
| TT48 | Sao Gliese 710 | tự dựng | 1 video: 070 | chưa làm |
| TT49 | Nền sao và dải Ngân Hà | lấy sẵn | tất cả video | chưa làm |

## MC: Mặt cắt

| Mã | Tên | Cách có | Dùng cho | Trạng thái |
|---|---|---|---|---|
| MC01 | Trái Đất | tự dựng | 2 video: 001, 093 | chưa làm |
| MC02 | Mặt Trời | tự dựng | 3 video: 002, 010, 092 | chưa làm |
| MC03 | Mặt Trăng | tự dựng | 1 video: 003 | chưa làm |
| MC04 | Sao Thổ | tự dựng | 2 video: 004, 037 | chưa làm |
| MC05 | Sao Mộc | tự dựng | 2 video: 006, 048 | chưa làm |
| MC06 | Sao Hỏa | tự dựng | 1 video: 007 | chưa làm |
| MC07 | Sao neutron | tự dựng | 1 video: 008 | chưa làm |
| MC08 | Sao chổi | tự dựng | 1 video: 009 | chưa làm |
| MC09 | Europa | tự dựng | 2 video: 030, 047 | chưa làm |
| MC10 | Titan | tự dựng | 1 video: 041 | chưa làm |
| MC11 | Sao Diêm Vương | tự dựng | 1 video: 049 | chưa làm |

## TR: Trái Đất biến dạng

| Mã | Tên | Cách có | Dùng cho | Trạng thái |
|---|---|---|---|---|
| TR01 | Đóng băng dần | tự dựng | 4 video: 011, 014, 027, 030 | chưa làm |
| TR02 | Tách làm hai | tự dựng | 1 video: 001 | chưa làm |
| TR03 | Nóng chảy | tự dựng | 2 video: 001, 061 | chưa làm |
| TR04 | Ngập triều | tự dựng | 4 video: 012, 016, 023, 032 | chưa làm |
| TR05 | Cạn biển | tự dựng | 3 video: 013, 029, 062 | chưa làm |
| TR06 | Có vành đai | tự dựng | 1 video: 017 | chưa làm |
| TR07 | Mất khí quyển | tự dựng | 1 video: 029 | chưa làm |
| TR08 | Chìm trong bóng tối | tự dựng | 3 video: 020, 027, 030 | chưa làm |
| TR09 | Nửa sáng nửa tối mãi mãi | tự dựng | 2 video: 015, 023 | chưa làm |
| TR10 | Thu nhỏ thành hạt cát, viên bi | tự dựng | 2 video: 031, 035 | chưa làm |
| TR11 | Phình to gấp đôi | tự dựng | 1 video: 034 | chưa làm |
| TR12 | Hiện đường sức từ | tự dựng | 2 video: 024, 066 | chưa làm |
| TR13 | Bản đồ thời khủng long | tự dựng | 3 video: 061, 079, 081 | chưa làm |
| TR14 | Gắn động cơ | tự dựng | 1 video: 096 | chưa làm |

## BC: Bối cảnh

| Mã | Tên | Cách có | Dùng cho | Trạng thái |
|---|---|---|---|---|
| BC01 | Vỉa hè Hà Nội, quán trà đá | tự dựng | 14 video: 011, 014, 020, 022, 027, 028, 030, 035, 036, 040, 066, 067, 073, 076 | chưa làm |
| BC02 | Hồ Gươm | tự dựng | 5 video: 017, 031, 035, 093, 100 | chưa làm |
| BC03 | Phố đông, kẹt xe | tự dựng | 6 video: 022, 023, 024, 033, 038, 074 | chưa làm |
| BC04 | Nhà người Việt, mâm cỗ Tết | tự dựng | 5 video: 011, 021, 051, 053, 090 | chưa làm |
| BC05 | Chợ | tự dựng | 3 video: 008, 056, 094 | chưa làm |
| BC06 | Bếp nhà | tự dựng | 3 video: 029, 052, 092 | chưa làm |
| BC07 | Ven biển, đồng bằng ngập | tự dựng | 3 video: 012, 016, 032 | chưa làm |
| BC08 | Đồng quê nhìn trời đêm | tự dựng | 12 video: 003, 006, 012, 016, 017, 021, 063, 064, 065, 068, 070, 080 | chưa làm |
| BC09 | Biển đóng băng | tự dựng | 4 video: 011, 014, 027, 030 | chưa làm |
| BC10 | Đáy biển có miệng phun nóng | tự dựng | 2 video: 030, 047 | chưa làm |
| BC11 | Hầm trú ẩn | tự dựng | 4 video: 014, 027, 030, 099 | chưa làm |
| BC12 | Trong trạm ISS | tự dựng | 7 video: 022, 050, 052, 054, 055, 057, 059 | chưa làm |
| BC13 | Quỹ đạo quanh Trái Đất | tự dựng | 5 video: 001, 036, 050, 059, 069 | chưa làm |
| BC14 | Mặt đất Mặt Trăng | tự dựng | 9 video: 045, 053, 054, 056, 057, 060, 068, 094, 100 | chưa làm |
| BC15 | Sao Hỏa ngoài trời | tự dựng | 9 video: 007, 028, 046, 051, 056, 058, 078, 089, 099 | chưa làm |
| BC16 | Căn cứ và nhà kính Sao Hỏa | tự dựng | 4 video: 051, 057, 058, 099 | chưa làm |
| BC17 | Bờ hồ trên Titan | tự dựng | 1 video: 041 | chưa làm |
| BC18 | Bầu trời Titan | tự dựng | 2 video: 016, 042 | chưa làm |
| BC19 | Mặt đất Sao Kim | tự dựng | 4 video: 013, 043, 044, 087 | chưa làm |
| BC20 | Thành phố trên mây Sao Kim | tự dựng | 1 video: 043 | chưa làm |
| BC21 | Trong mây Sao Mộc | tự dựng | 1 video: 048 | chưa làm |
| BC22 | Trong mây Sao Thổ | tự dựng | 1 video: 004 | chưa làm |
| BC23 | Đồng băng Sao Diêm Vương | tự dựng | 2 video: 018, 049 | chưa làm |
| BC24 | Mặt băng Europa | tự dựng | 1 video: 047 | chưa làm |
| BC25 | Biển ngầm Europa | tự dựng | 1 video: 047 | chưa làm |
| BC26 | Bề mặt sao chổi | tự dựng | 1 video: 009 | chưa làm |
| BC27 | Sát bề mặt sao neutron | tự dựng | 2 video: 008, 040 | chưa làm |
| BC28 | Bề mặt tiểu hành tinh | tự dựng | 2 video: 064, 097 | chưa làm |
| BC29 | Buồng lái tàu liên sao | tự dựng | 7 video: 036, 039, 070, 071, 072, 074, 075 | chưa làm |
| BC30 | Phòng điều khiển, họp báo | tự dựng | 6 video: 046, 064, 066, 085, 087, 097 | chưa làm |
| BC31 | Đài thiên văn | tự dựng | 5 video: 077, 082, 083, 084, 088 | chưa làm |
| BC32 | Rừng khủng long | tự dựng | 3 video: 061, 079, 081 | chưa làm |
| BC33 | Đường hầm xuyên Trái Đất | tự dựng | 1 video: 093 | chưa làm |
| BC34 | Nam Cực, nhặt thiên thạch | tự dựng | 2 video: 089, 094 | chưa làm |
| BC35 | Trong thang máy vũ trụ | tự dựng | 1 video: 095 | chưa làm |
| BC36 | Mặt đất siêu Trái Đất | tự dựng | 2 video: 034, 086 | chưa làm |
| BC37 | Hành tinh dưới mặt trời đỏ | tự dựng | 2 video: 015, 086 | chưa làm |
| BC38 | Phòng thí nghiệm kỹ sư điên | tự dựng | 15 video: 002, 005, 010, 019, 025, 026, 035, 036, 037, 075, 076, 090, 091, 096, 098 | chưa làm |
| BC39 | Bãi động cơ khổng lồ | tự dựng | 1 video: 096 | chưa làm |
| BC40 | Bắc Cực | tự dựng | 3 video: 017, 023, 024 | chưa làm |
| BC41 | Phòng xử án hành tinh | tự dựng | 2 video: 018, 049 | chưa làm |
| BC42 | Biển trên K2-18b | tự dựng | 1 video: 088 | chưa làm |
| BC43 | Giữa đàn vệ tinh quanh Mặt Trời | tự dựng | 1 video: 098 | chưa làm |
| BC44 | Đáy biển cạn khô | tự dựng | 3 video: 013, 029, 062 | chưa làm |

## NV: Nhân vật

| Mã | Tên | Cách có | Dùng cho | Trạng thái |
|---|---|---|---|---|
| NV01 | Chú Bảy bán trà đá | tự dựng | 12 video: 011, 014, 020, 022, 027, 028, 029, 030, 066, 067, 073, 074 | chưa làm |
| NV02 | Cô bán thịt ngoài chợ | tự dựng | 3 video: 008, 056, 094 | chưa làm |
| NV03 | Bà ngoại lo ngày Rằm | tự dựng | 5 video: 003, 021, 051, 053, 068 | chưa làm |
| NV04 | Anh shipper | tự dựng | 4 video: 023, 024, 074, 088 | chưa làm |
| NV05 | Em bé hay hỏi ngược | tự dựng | 9 video: 002, 006, 010, 025, 031, 037, 044, 076, 080 | chưa làm |
| NV06 | Kỹ sư điên | tự dựng | 15 video: 001, 005, 019, 026, 035, 036, 037, 075, 090, 091, 092, 095, 096, 098, 100 | chưa làm |
| NV07 | Phi hành gia Việt, áo không logo | tự dựng | 25 video: 004, 007, 009, 039, 041, 042, 043, 044, 045, 046, 047, 048, 049, 050, 052, 054, 055, 057, 058, 059, 060, 071, 072, 075, 099 | chưa làm |
| NV08 | Người khổng lồ cao 100 km | tự dựng | 1 video: 033 | chưa làm |
| NV09 | Đám đông | tự dựng | 6 video: 001, 022, 023, 064, 069, 085 | chưa làm |
| NV10 | Lính cứu hỏa | tự dựng | 1 video: 092 | chưa làm |
| NV11 | Bác nông dân | tự dựng | 2 video: 028, 058 | chưa làm |
| NV12 | Người dẫn họp báo | tự dựng | 6 video: 064, 066, 085, 087, 088, 097 | chưa làm |
| NV13 | Cặp anh em sinh đôi | tự dựng | 2 video: 072, 073 | chưa làm |
| NV14 | Người ngắm sao thời xưa | tự dựng | 2 video: 065, 080 | chưa làm |
| NV15 | Người ngoài hành tinh lùn, khỏe | tự dựng | 2 video: 034, 086 | chưa làm |
| NV16 | Người ngoài hành tinh cao, mảnh | tự dựng | 1 video: 086 | chưa làm |
| NV17 | Người ngoài hành tinh kiểu bạch tuộc | tự dựng | 2 video: 084, 086 | chưa làm |
| NV18 | Người ngoài hành tinh cầm ống nhòm | tự dựng | 5 video: 081, 082, 083, 084, 090 | chưa làm |
| NV19 | Khủng long bạo chúa | tự dựng | 3 video: 061, 079, 081 | chưa làm |
| NV20 | Khủng long cổ dài | tự dựng | 3 video: 061, 079, 081 | chưa làm |
| NV21 | Thằn lằn bay | tự dựng | 2 video: 061, 079 | chưa làm |
| NV22 | Khủng long thông minh | tự dựng | 1 video: 061 | chưa làm |
| NV23 | Sinh vật biển ngầm Europa | tự dựng | 2 video: 030, 047 | chưa làm |

## PT: Tàu, máy, xe

| Mã | Tên | Cách có | Dùng cho | Trạng thái |
|---|---|---|---|---|
| PT01 | Trạm ISS | lấy sẵn | 9 video: 001, 017, 022, 050, 052, 054, 055, 057, 059 | chưa làm |
| PT02 | Tên lửa Saturn V | lấy sẵn | 3 video: 034, 045, 060 | chưa làm |
| PT03 | Tàu đáp Mặt Trăng Apollo | lấy sẵn | 3 video: 045, 060, 094 | chưa làm |
| PT04 | Voyager | lấy sẵn | 4 video: 082, 083, 090, 091 | chưa làm |
| PT05 | Cassini và Huygens | lấy sẵn | 3 video: 004, 016, 041 | chưa làm |
| PT06 | Rosetta | lấy sẵn | 1 video: 009 | chưa làm |
| PT07 | Trực thăng Dragonfly | lấy sẵn | 1 video: 042 | chưa làm |
| PT08 | Trực thăng Ingenuity | lấy sẵn | 1 video: 046 | chưa làm |
| PT09 | Xe Perseverance | lấy sẵn | 4 video: 007, 046, 078, 089 | chưa làm |
| PT10 | Xe Curiosity | lấy sẵn | 2 video: 028, 058 | chưa làm |
| PT11 | Juno | lấy sẵn | 2 video: 012, 048 | chưa làm |
| PT12 | Galileo | lấy sẵn | 2 video: 047, 048 | chưa làm |
| PT13 | New Horizons | lấy sẵn | 2 video: 018, 049 | chưa làm |
| PT14 | Magellan | lấy sẵn | 2 video: 043, 087 | chưa làm |
| PT15 | Parker Solar Probe | lấy sẵn | 2 video: 010, 091 | chưa làm |
| PT16 | DART | lấy sẵn | 1 video: 097 | chưa làm |
| PT17 | MAVEN | lấy sẵn | 2 video: 024, 099 | chưa làm |
| PT18 | Kính Webb | lấy sẵn | 2 video: 038, 088 | chưa làm |
| PT19 | Kính Hubble | lấy sẵn | 2 video: 038, 063 | chưa làm |
| PT20 | Kính Chandra | lấy sẵn | 1 video: 078 | chưa làm |
| PT21 | SOHO | lấy sẵn | 2 video: 010, 066 | chưa làm |
| PT22 | Chảo thu tín hiệu 70 m | lấy sẵn | 4 video: 077, 082, 083, 084 | chưa làm |
| PT23 | Bộ đồ phi hành gia | lấy sẵn | 4 video: 045, 050, 059, 060 | chưa làm |
| PT24 | Gương phản xạ laser Apollo | tự dựng | 1 video: 068 | chưa làm |
| PT25 | Europa Clipper | tự dựng | 1 video: 047 | chưa làm |
| PT26 | Vệ tinh định vị GPS | tự dựng | 3 video: 017, 066, 072 | chưa làm |
| PT27 | Rác vũ trụ và đàn vệ tinh | tự dựng | 3 video: 017, 036, 066 | chưa làm |
| PT28 | Tàu liên sao tự nghĩ ra | tự dựng | 7 video: 036, 039, 070, 071, 072, 074, 075 | chưa làm |
| PT29 | Khí cầu trên Sao Kim | tự dựng | 1 video: 043 | chưa làm |
| PT30 | Cánh bay đeo tay | tự dựng | 1 video: 042 | chưa làm |
| PT31 | Máy bay chở khách | tự dựng | 4 video: 022, 023, 059, 073 | chưa làm |
| PT32 | Xe máy, xe khách Việt Nam | tự dựng | 6 video: 011, 022, 023, 024, 033, 074 | chưa làm |
| PT33 | Máy khoan lòng đất, khoan băng | tự dựng | 2 video: 047, 093 | chưa làm |
| PT34 | Thang máy vũ trụ | tự dựng | 1 video: 095 | chưa làm |
| PT35 | Động cơ đẩy Trái Đất | tự dựng | 1 video: 096 | chưa làm |
| PT36 | Tấm pin quanh Mặt Trời | tự dựng | 1 video: 098 | chưa làm |

## DV: Đồ vật

| Mã | Tên | Cách có | Dùng cho | Trạng thái |
|---|---|---|---|---|
| DV01 | Con dao khổng lồ | tự dựng | 8 video: 001, 002, 003, 004, 005, 006, 007, 008 | chưa làm |
| DV02 | Bộ trà đá vỉa hè | tự dựng | 6 video: 011, 014, 020, 027, 028, 030 | chưa làm |
| DV03 | Bát phở | tự dựng | 2 video: 022, 029 | chưa làm |
| DV04 | Nồi và bánh chưng | tự dựng | 3 video: 011, 051, 052 | chưa làm |
| DV05 | Cành đào, bao lì xì | tự dựng | 4 video: 011, 021, 051, 053 | chưa làm |
| DV06 | Lịch âm, lịch treo tường | tự dựng | 5 video: 011, 021, 044, 051, 068 | chưa làm |
| DV07 | Đồng hồ | tự dựng | 6 video: 011, 022, 027, 071, 072, 073 | chưa làm |
| DV08 | Điện thoại | tự dựng | 6 video: 012, 024, 051, 059, 066, 088 | chưa làm |
| DV09 | Phin cà phê | tự dựng | 1 video: 054 | chưa làm |
| DV10 | Cốc uống không trọng lực | tự dựng | 2 video: 054, 057 | chưa làm |
| DV11 | Cân lò xo | tự dựng | 2 video: 034, 056 | chưa làm |
| DV12 | Cân đĩa | tự dựng | 1 video: 056 | chưa làm |
| DV13 | Que diêm, bật lửa | tự dựng | 2 video: 041, 053 | chưa làm |
| DV14 | Bình oxy | tự dựng | 2 video: 041, 099 | chưa làm |
| DV15 | Vòi cứu hỏa, xô nước | tự dựng | 1 video: 092 | chưa làm |
| DV16 | Bồn tắm khổng lồ | tự dựng | 1 video: 037 | chưa làm |
| DV17 | Bộ bóng đúng tỉ lệ | tự dựng | 1 video: 031 | chưa làm |
| DV18 | Viên bi hố đen | tự dựng | 1 video: 035 | chưa làm |
| DV19 | Hạt bụi, viên sỏi | tự dựng | 1 video: 036 | chưa làm |
| DV20 | Ly trà sữa và ống hút | tự dựng | 1 video: 100 | chưa làm |
| DV21 | Quả pháo hoa | tự dựng | 1 video: 053 | chưa làm |
| DV22 | Quạt trần, quạt bàn | tự dựng | 2 video: 046, 055 | chưa làm |
| DV23 | Máy giặt | tự dựng | 1 video: 040 | chưa làm |
| DV24 | Chậu rau muống | tự dựng | 1 video: 058 | chưa làm |
| DV25 | Khoai tây, xà lách | tự dựng | 1 video: 058 | chưa làm |
| DV26 | Vàng miếng | tự dựng | 2 video: 008, 056 | chưa làm |
| DV27 | Đĩa vàng Voyager | tự dựng | 1 video: 090 | chưa làm |
| DV28 | Lá cờ, dấu chân trên trăng | tự dựng | 1 video: 060 | chưa làm |
| DV29 | Tivi cũ | tự dựng | 3 video: 060, 082, 085 | chưa làm |
| DV30 | Túi ngủ treo tường | tự dựng | 1 video: 055 | chưa làm |
| DV31 | Máy lọc nước tuần hoàn | tự dựng | 1 video: 057 | chưa làm |
| DV32 | Kính hồng ngoại | tự dựng | 1 video: 038 | chưa làm |
| DV33 | Gậy và bóng golf | tự dựng | 1 video: 045 | chưa làm |
| DV34 | Hòn thiên thạch | tự dựng | 3 video: 061, 089, 094 | chưa làm |
| DV35 | La bàn | tự dựng | 1 video: 024 | chưa làm |
| DV36 | Ô, kem chống nắng | tự dựng | 1 video: 025 | chưa làm |
| DV37 | Cầu Long Biên | tự dựng | 1 video: 017 | chưa làm |
| DV38 | Cuộn cáp | tự dựng | 1 video: 095 | chưa làm |
| DV39 | Máy điện báo | tự dựng | 1 video: 066 | chưa làm |
| DV40 | Tờ giấy gấp lỗ sâu | tự dựng | 1 video: 075 | chưa làm |
| DV41 | Thùng phiếu | tự dựng | 1 video: 049 | chưa làm |
| DV42 | Viên kim cương | tự dựng | 2 video: 004, 062 | chưa làm |
| DV43 | Sợi mì | tự dựng | 2 video: 008, 071 | chưa làm |
| DV44 | Bánh donut | tự dựng | 1 video: 077 | chưa làm |
| DV45 | Bếp gas | tự dựng | 2 video: 010, 092 | chưa làm |
| DV46 | Quả dưa hấu bổ đôi | tự dựng | 2 video: 004, 007 | chưa làm |

## HU: Hiệu ứng

| Mã | Tên | Cách có | Dùng cho | Trạng thái |
|---|---|---|---|---|
| HU01 | Nổ lớn | tự dựng | 5 video: 008, 019, 061, 065, 092 | chưa làm |
| HU02 | Va chạm, mảnh vỡ bay | tự dựng | 7 video: 001, 003, 011, 032, 061, 094, 097 | chưa làm |
| HU03 | Băng lan | tự dựng | 4 video: 011, 014, 027, 030 | chưa làm |
| HU04 | Không khí hóa lỏng, thành tuyết | tự dựng | 3 video: 011, 027, 030 | chưa làm |
| HU05 | Nước sôi trong chân không | tự dựng | 2 video: 029, 100 | chưa làm |
| HU06 | Sóng thần, triều dâng | tự dựng | 5 video: 012, 016, 023, 032, 061 | chưa làm |
| HU07 | Gió bão | tự dựng | 3 video: 013, 023, 048 | chưa làm |
| HU08 | Lửa cháy rồi tắt | tự dựng | 3 video: 041, 053, 092 | chưa làm |
| HU09 | Lửa hình cầu | tự dựng | 2 video: 052, 053 | chưa làm |
| HU10 | Nước bay lơ lửng | tự dựng | 4 video: 022, 052, 054, 057 | chưa làm |
| HU11 | Mưa metan rơi chậm | tự dựng | 2 video: 016, 041 | chưa làm |
| HU12 | Bay xuyên mây dày | tự dựng | 4 video: 004, 013, 043, 048 | chưa làm |
| HU13 | Sét | tự dựng | 2 video: 043, 048 | chưa làm |
| HU14 | Cực quang | tự dựng | 2 video: 024, 066 | chưa làm |
| HU15 | Gió Mặt Trời | tự dựng | 3 video: 024, 066, 099 | chưa làm |
| HU16 | Bề mặt Mặt Trời sôi | tự dựng | 5 video: 002, 010, 062, 091, 092 | chưa làm |
| HU17 | Bốc hơi thành đuôi | tự dựng | 4 video: 009, 018, 026, 070 | chưa làm |
| HU18 | Ánh sáng bẻ cong quanh hố đen | tự dựng | 8 video: 005, 020, 039, 067, 071, 072, 076, 077 | chưa làm |
| HU19 | Kéo thành sợi mì | tự dựng | 1 video: 071 | chưa làm |
| HU20 | Sao dồn về phía trước | tự dựng | 1 video: 074 | chưa làm |
| HU21 | Sóng hấp dẫn | tự dựng | 3 video: 005, 027, 078 | chưa làm |
| HU22 | Hạt sáng lạc đường | tự dựng | 1 video: 010 | chưa làm |
| HU23 | Đèn pha sao neutron | tự dựng | 2 video: 008, 040 | chưa làm |
| HU24 | Mưa sao băng | tự dựng | 4 video: 017, 026, 061, 070 | chưa làm |
| HU25 | Đất nứt, dung nham | tự dựng | 4 video: 001, 032, 061, 093 | chưa làm |
| HU26 | Bụi Mặt Trăng, bụi Sao Hỏa | tự dựng | 5 video: 028, 045, 046, 060, 094 | chưa làm |
| HU27 | Người rơi tự do | tự dựng | 5 video: 004, 048, 059, 071, 093 | chưa làm |
| HU28 | Phóng tên lửa | tự dựng | 3 video: 034, 064, 091 | chưa làm |
| HU29 | Miệng lỗ sâu | tự dựng | 1 video: 075 | chưa làm |
| HU30 | Hố đen bốc hơi | tự dựng | 1 video: 076 | chưa làm |
| HU31 | Thu phóng tỉ lệ | tự dựng | 5 video: 031, 033, 035, 039, 081 | chưa làm |
| HU32 | Cây mọc nhanh | tự dựng | 3 video: 015, 058, 099 | chưa làm |
| HU33 | Viền khí quyển | tự dựng | tất cả video | chưa làm |
| HU34 | Sóng âm hiện hình | tự dựng | 2 video: 078, 082 | chưa làm |
| HU35 | Đổi màu bầu trời | tự dựng | 5 video: 015, 016, 025, 028, 049 | chưa làm |

## DH: Đồ họa

| Mã | Tên | Cách có | Dùng cho | Trạng thái |
|---|---|---|---|---|
| DH01 | Thẻ tên chương | tự dựng | tất cả video | chưa làm |
| DH02 | Phụ đề | tự dựng | tất cả video | chưa làm |
| DH03 | Dấu SAI RỒI và chữ lật | tự dựng | tất cả video | chưa làm |
| DH04 | Bảng nguồn cuối phim | tự dựng | tất cả video | chưa làm |
| DH05 | Mẫu thumbnail | tự dựng | tất cả video | chưa làm |
| DH06 | Đồng hồ đếm | tự dựng | 9 video: 011, 022, 027, 029, 030, 048, 064, 093, 097 | chưa làm |
| DH07 | Nhiệt kế | tự dựng | 7 video: 011, 013, 014, 027, 030, 043, 093 | chưa làm |
| DH08 | Vòng quỹ đạo | tự dựng | 13 video: 011, 013, 014, 018, 020, 026, 051, 064, 067, 070, 091, 096, 097 | chưa làm |
| DH09 | So kích cỡ | tự dựng | 8 video: 012, 019, 031, 035, 037, 039, 040, 062 | chưa làm |
| DH10 | Thanh khoảng cách | tự dựng | 8 video: 031, 065, 081, 082, 083, 084, 088, 100 | chưa làm |
| DH11 | Bản đồ Việt Nam | tự dựng | 5 video: 001, 016, 017, 032, 093 | chưa làm |
| DH12 | Quả địa cầu chỉ điểm | tự dựng | 5 video: 023, 027, 061, 069, 093 | chưa làm |
| DH13 | Mũi tên lực | tự dựng | 5 video: 003, 032, 059, 069, 093 | chưa làm |
| DH14 | Thanh thời gian | tự dựng | 7 video: 062, 063, 068, 079, 081, 089, 090 | chưa làm |
| DH15 | Chỉ dẫn các lớp | tự dựng | 9 video: 001, 002, 003, 004, 007, 008, 041, 047, 048 | chưa làm |
| DH16 | Biểu đồ đơn giản | tự dựng | 5 video: 025, 057, 086, 087, 099 | chưa làm |
| DH17 | Bảng điểm thế vận hội Mặt Trăng | tự dựng | 1 video: 045 | chưa làm |
| DH18 | Khung tin nhắn | tự dựng | 3 video: 024, 083, 088 | chưa làm |

## AN: Nhạc nền

| Mã | Tên | Cách có | Dùng cho | Trạng thái |
|---|---|---|---|---|
| AN01 | Tò mò | tổng hợp hoặc CC0 | tất cả video | chưa làm |
| AN02 | Hài nhẹ | tổng hợp hoặc CC0 | tất cả video | chưa làm |
| AN03 | Căng thẳng | tổng hợp hoặc CC0 | tất cả video | chưa làm |
| AN04 | Kỳ vĩ | tổng hợp hoặc CC0 | tất cả video | chưa làm |
| AN05 | Bí ẩn | tổng hợp hoặc CC0 | tất cả video | chưa làm |
| AN06 | Lạnh lẽo | tổng hợp hoặc CC0 | 6 video: 011, 014, 027, 030, 047, 049 | chưa làm |
| AN07 | Gấp gáp | tổng hợp hoặc CC0 | 8 video: 001, 011, 022, 029, 061, 064, 071, 097 | chưa làm |
| AN08 | Buồn, chia tay | tổng hợp hoặc CC0 | 5 video: 021, 046, 062, 068, 090 | chưa làm |
| AN09 | Không khí Tết | tổng hợp hoặc CC0 | 4 video: 011, 021, 051, 053 | chưa làm |
| AN10 | Dưới nước, sâu thẳm | tổng hợp hoặc CC0 | 3 video: 030, 047, 088 | chưa làm |
| AN11 | Rùng rợn nhẹ | tổng hợp hoặc CC0 | 5 video: 005, 039, 067, 071, 084 | chưa làm |
| AN12 | Kết phim | tổng hợp hoặc CC0 | tất cả video | chưa làm |

## AT: Tiếng động

| Mã | Tên | Cách có | Dùng cho | Trạng thái |
|---|---|---|---|---|
| AT01 | Vút chuyển cảnh | tổng hợp hoặc CC0 | tất cả video | chưa làm |
| AT02 | Chuông sai rồi | tổng hợp hoặc CC0 | tất cả video | chưa làm |
| AT03 | Chuông đúng rồi | tổng hợp hoặc CC0 | tất cả video | chưa làm |
| AT04 | Nhạc hiệu chuyển chương | tổng hợp hoặc CC0 | tất cả video | chưa làm |
| AT05 | Tích tắc đồng hồ | tổng hợp hoặc CC0 | 11 video: 011, 022, 027, 029, 030, 048, 064, 072, 073, 093, 097 | chưa làm |
| AT06 | Nổ trầm | tổng hợp hoặc CC0 | 5 video: 008, 019, 061, 065, 092 | chưa làm |
| AT07 | Va chạm nặng | tổng hợp hoặc CC0 | 7 video: 001, 003, 011, 032, 061, 094, 097 | chưa làm |
| AT08 | Băng nứt | tổng hợp hoặc CC0 | 5 video: 011, 014, 027, 030, 047 | chưa làm |
| AT09 | Gió hú | tổng hợp hoặc CC0 | 7 video: 013, 014, 023, 027, 028, 049, 099 | chưa làm |
| AT10 | Sóng biển, sóng thần | tổng hợp hoặc CC0 | 5 video: 012, 016, 023, 032, 061 | chưa làm |
| AT11 | Nước nhỏ giọt | tổng hợp hoặc CC0 | 5 video: 047, 052, 054, 057, 058 | chưa làm |
| AT12 | Nước sôi | tổng hợp hoặc CC0 | 3 video: 029, 052, 100 | chưa làm |
| AT13 | Lửa cháy | tổng hợp hoặc CC0 | 4 video: 030, 041, 053, 092 | chưa làm |
| AT14 | Quẹt diêm | tổng hợp hoặc CC0 | 2 video: 041, 053 | chưa làm |
| AT15 | Sấm sét | tổng hợp hoặc CC0 | 2 video: 043, 048 | chưa làm |
| AT16 | Mưa rơi | tổng hợp hoặc CC0 | 3 video: 016, 041, 043 | chưa làm |
| AT17 | Đất rung | tổng hợp hoặc CC0 | 6 video: 001, 032, 061, 068, 069, 093 | chưa làm |
| AT18 | Còi báo động | tổng hợp hoặc CC0 | 5 video: 022, 023, 064, 066, 096 | chưa làm |
| AT19 | Tim đập | tổng hợp hoặc CC0 | 4 video: 029, 048, 071, 093 | chưa làm |
| AT20 | Hơi thở trong mũ | tổng hợp hoặc CC0 | 5 video: 041, 043, 045, 050, 071 | chưa làm |
| AT21 | Bộ đàm rè | tổng hợp hoặc CC0 | 5 video: 046, 050, 060, 082, 084 | chưa làm |
| AT22 | Bước chân trên bụi | tổng hợp hoặc CC0 | 4 video: 045, 046, 051, 060 | chưa làm |
| AT23 | Tàu rung | tổng hợp hoặc CC0 | 4 video: 034, 071, 074, 075 | chưa làm |
| AT24 | Động cơ gầm | tổng hợp hoặc CC0 | 4 video: 034, 064, 091, 096 | chưa làm |
| AT25 | Cửa khí mở | tổng hợp hoặc CC0 | 4 video: 050, 051, 057, 075 | chưa làm |
| AT26 | Cánh quạt trực thăng | tổng hợp hoặc CC0 | 2 video: 042, 046 | chưa làm |
| AT27 | Quạt máy | tổng hợp hoặc CC0 | 2 video: 046, 055 | chưa làm |
| AT28 | Máy giặt vắt | tổng hợp hoặc CC0 | 1 video: 040 | chưa làm |
| AT29 | Xe máy, còi xe | tổng hợp hoặc CC0 | 6 video: 011, 022, 023, 024, 033, 074 | chưa làm |
| AT30 | Tiếng chợ | tổng hợp hoặc CC0 | 3 video: 008, 056, 094 | chưa làm |
| AT31 | Rót trà đá, đá lạch cạch | tổng hợp hoặc CC0 | 6 video: 011, 014, 020, 027, 028, 030 | chưa làm |
| AT32 | Húp phở | tổng hợp hoặc CC0 | 2 video: 022, 029 | chưa làm |
| AT33 | Đồng xu, đếm tiền | tổng hợp hoặc CC0 | 4 video: 008, 056, 073, 094 | chưa làm |
| AT34 | Đám đông ồ lên | tổng hợp hoặc CC0 | 5 video: 001, 045, 064, 069, 085 | chưa làm |
| AT35 | Vỗ tay | tổng hợp hoặc CC0 | 3 video: 045, 049, 097 | chưa làm |
| AT36 | Gà gáy | tổng hợp hoặc CC0 | 4 video: 010, 023, 044, 050 | chưa làm |
| AT37 | Pháo hoa | tổng hợp hoặc CC0 | 2 video: 051, 053 | chưa làm |
| AT38 | Chuông giao thừa | tổng hợp hoặc CC0 | 4 video: 011, 044, 051, 053 | chưa làm |
| AT39 | Khủng long gầm | tổng hợp hoặc CC0 | 3 video: 061, 079, 081 | chưa làm |
| AT40 | Sinh vật lạ | tổng hợp hoặc CC0 | 4 video: 047, 084, 086, 088 | chưa làm |
| AT41 | Tiếng trầm quanh hố đen | tổng hợp hoặc CC0 | 8 video: 005, 020, 039, 067, 071, 072, 076, 077 | chưa làm |
| AT42 | Tiếng hai hố đen nhập nhau | tổng hợp hoặc CC0 | 2 video: 005, 078 | chưa làm |
| AT43 | Nhịp gõ của sao neutron | tổng hợp hoặc CC0 | 2 video: 008, 040 | chưa làm |
| AT44 | Mũi khoan | tổng hợp hoặc CC0 | 2 video: 047, 093 | chưa làm |
| AT45 | Dây cáp căng | tổng hợp hoặc CC0 | 1 video: 095 | chưa làm |
| AT46 | Điện xẹt | tổng hợp hoặc CC0 | 2 video: 024, 066 | chưa làm |
| AT47 | Máy ảnh chụp | tổng hợp hoặc CC0 | 2 video: 060, 077 | chưa làm |
| AT48 | Bong bóng dưới nước | tổng hợp hoặc CC0 | 4 video: 030, 047, 052, 088 | chưa làm |
