# Tài sản cần cho 100 video

> File này do `tools/tao_tai_lieu.py` sinh ra từ `data/tai-san.json`. Muốn sửa thì sửa JSON rồi chạy lại lệnh đó.

**Tổng: 336 tài sản dùng chung**, gồm 276 thứ để nhìn và 60 thứ để nghe. Trong 276 thứ để nhìn: 31 thứ lấy sẵn, 101 thứ lấy về rồi sửa, 144 thứ tự dựng.

- **Lấy sẵn:** tải về dùng luôn, chỉ chỉnh cỡ và ánh sáng.
- **Lấy rồi sửa:** có mẫu gốc miễn phí, phải đổi màu, ghép thêm hoặc sửa hình.
- **Tự dựng:** không thấy mẫu hợp, hoặc bản chất là code.

**Đã có 276 trên 336.** Cột Nguồn ghi theo tệp mà từng món thật sự mở khi vẽ (`data/tep-tung-mon.json`). HDRI và ambientCG là ánh sáng và bề mặt, đều CC0. Giấy phép: [GIAY_PHEP.md](GIAY_PHEP.md).

Mỗi nhóm nằm trong một tệp `tai-san/<mã nhóm viết thường>.js`. Cách gọi: [CACH_DUNG.md](CACH_DUNG.md).

Con số này đếm từ sườn 6 chương, chưa phải từ kịch bản trọn vẹn, nên sẽ thay đổi. Viết xong kịch bản nào thì soát lại danh sách cho video đó.

| Mã | Nhóm | Số lượng | Lấy sẵn | Lấy rồi sửa | Tự dựng | Chỉ dùng cho 1 video |
|---|---|---|---|---|---|---|
| TT | Thiên thể: hành tinh, mặt trăng, sao, hố đen, thiên hà | 49 | 0 | 32 | 17 | 20 |
| MC | Mặt cắt: bổ đôi ra thấy các lớp bên trong | 11 | 0 | 9 | 2 | 6 |
| TR | Trái Đất biến dạng: cùng quả địa cầu nhưng đổi trạng thái | 14 | 0 | 14 | 0 | 5 |
| BC | Bối cảnh: nơi câu chuyện xảy ra | 44 | 0 | 18 | 26 | 12 |
| NV | Nhân vật: đều tự nghĩ ra, không giống người thật | 23 | 0 | 1 | 22 | 4 |
| PT | Tàu, máy, xe: phần lớn có mẫu 3D miễn phí của NASA | 36 | 22 | 2 | 12 | 12 |
| DV | Đồ vật: đạo cụ gây cười và so sánh | 46 | 9 | 2 | 35 | 26 |
| HU | Hiệu ứng: viết code một lần, dùng nhiều phim | 35 | 0 | 9 | 26 | 5 |
| DH | Đồ họa: mẫu chữ và sơ đồ | 18 | 0 | 14 | 4 | 1 |
| AN | Nhạc nền: mỗi bản dài 2–4 phút, lặp được | 12 | – | – | – | 0 |
| AT | Tiếng động: tự tổng hợp bằng code hoặc lấy tệp CC0 | 48 | – | – | – | 2 |

## Dựng theo thứ tự nào

Không làm hết một lượt. Làm tới video nào chuẩn bị cho video đó, đồ làm rồi dùng lại cho video sau. Bảng chỉ đếm thứ **mới**, chưa có từ video trước.

| Thứ tự | Video | Lấy sẵn | Lấy rồi sửa | Tự dựng |
|---|---|---|---|---|
| 1 | VT-011 Trái Đất đổi chỗ Sao Thổ: ai toang trước? | 2 | 15 | 12 |
| 2 | VT-093 Đào xuyên Trái Đất từ Hà Nội thì ra đâu? | 0 | 3 | 6 |
| 3 | VT-041 Giữa hồ khí đốt trên Titan, quẹt diêm có nổ? | 2 | 2 | 6 |
| 4 | VT-091 Vì sao bay vào Mặt Trời khó hơn bay khỏi Hệ Mặt Trời? | 2 | 4 | 1 |
| 5 | VT-001 Bổ đôi Trái Đất thì hai nửa có trôi đi mãi? | 1 | 3 | 2 |
| 6 | VT-039 TON 618 đặt vào Hệ Mặt Trời thì to cỡ nào? | 0 | 4 | 4 |
| 7 | VT-071 Rơi vào hố đen thì chết vì gì trước? | 0 | 0 | 2 |
| 8 | VT-092 Dội nước vào Mặt Trời thì tắt? | 2 | 2 | 3 |
| 9 | VT-059 Trên trạm ISS có trọng lực không? | 1 | 0 | 3 |
| 10 | VT-031 Trái Đất bằng hạt cát thì Mặt Trời ở đâu? | 0 | 6 | 3 |
| | **Cộng 10 video đầu** | **10** trên 31 | **39** trên 101 | **42** trên 144 |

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

![Thiên thể](bang-anh/TT.jpg)

| Mã | Tên | Cách có | Nguồn | Dùng cho | Trạng thái |
|---|---|---|---|---|---|
| TT01 | Trái Đất ban ngày | lấy rồi sửa | Solar System Scope; PaleoDEM; nền sao Solar System Scope | 47 video: 001, 003, 011, 012, 013, 014, 015, 016, 017, 020, 021, 022, 023, 024, 025, 026, 027, 028, 029, 030, 031, 032, 033, 034, 035, 050, 059, 061, 062, 063, 064, 065, 066, 067, 068, 069, 070, 079, 081, 082, 083, 091, 093, 095, 096, 097, 100 | đã có |
| TT02 | Trái Đất: mây và đèn đêm | lấy rồi sửa | Solar System Scope; PaleoDEM; nền sao Solar System Scope | 14 video: 001, 011, 012, 017, 020, 021, 023, 024, 025, 027, 050, 066, 069, 082 | đã có |
| TT03 | Mặt Trăng | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | 21 video: 001, 003, 011, 012, 016, 020, 021, 031, 032, 035, 045, 053, 054, 056, 057, 060, 068, 081, 094, 095, 100 | đã có |
| TT04 | Mặt Trời | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | 20 video: 002, 010, 011, 013, 014, 015, 018, 019, 020, 027, 030, 031, 062, 066, 067, 078, 091, 092, 096, 098 | đã có |
| TT05 | Sao Thủy | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | 4 video: 018, 031, 062, 098 | đã có |
| TT06 | Sao Kim: lớp mây | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | 6 video: 013, 043, 044, 062, 087, 091 | đã có |
| TT07 | Sao Kim: mặt đất | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | 4 video: 013, 043, 044, 087 | đã có |
| TT08 | Sao Hỏa | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | 13 video: 007, 014, 024, 028, 046, 051, 054, 056, 057, 058, 078, 089, 099 | đã có |
| TT09 | Sao Mộc | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | 10 video: 006, 012, 026, 031, 047, 048, 056, 067, 078, 096 | đã có |
| TT10 | Sao Thổ và vành đai | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | 8 video: 004, 011, 016, 017, 031, 037, 041, 078 | đã có |
| TT11 | Sao Thiên Vương | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | 2 video: 031, 037 | đã có |
| TT12 | Sao Hải Vương | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | 4 video: 031, 037, 039, 067 | đã có |
| TT13 | Sao Diêm Vương | lấy rồi sửa | NASA 3D: ảnh diem_vuong; nền sao Solar System Scope | 4 video: 018, 031, 032, 049 | đã có |
| TT14 | Charon | lấy rồi sửa | NASA 3D: ảnh charon; nền sao Solar System Scope | 2 video: 032, 049 | đã có |
| TT15 | Titan | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | 5 video: 016, 041, 042, 047, 062 | đã có |
| TT16 | Europa | lấy rồi sửa | NASA 3D: ảnh europa; nền sao Solar System Scope | 3 video: 012, 030, 047 | đã có |
| TT17 | Io | lấy rồi sửa | NASA 3D: ảnh io; nền sao Solar System Scope | 1 video: 012 | đã có |
| TT18 | Enceladus | lấy rồi sửa | NASA 3D: ảnh enceladus; nền sao Solar System Scope | 1 video: 047 | đã có |
| TT19 | Phobos và Deimos | tự dựng | nền sao Solar System Scope | 1 video: 051 | đã có |
| TT20 | Tiểu hành tinh Bennu, Itokawa | lấy rồi sửa | NASA 3D: Asteroid 101955 Bennu; nền sao Solar System Scope | 5 video: 026, 061, 064, 096, 097 | đã có |
| TT21 | Didymos và Dimorphos | lấy rồi sửa | NASA 3D: Asteroid 101955 Bennu; nền sao Solar System Scope | 1 video: 097 | đã có |
| TT22 | Nhân sao chổi 67P | tự dựng | nền sao Solar System Scope | 1 video: 009 | đã có |
| TT23 | Sao chổi có đuôi | tự dựng | nền sao Solar System Scope | 4 video: 009, 018, 026, 070 | đã có |
| TT24 | Vành đai tiểu hành tinh | tự dựng | nền sao Solar System Scope | 1 video: 026 | đã có |
| TT25 | Đám mây Oort | tự dựng | nền sao Solar System Scope | 1 video: 070 | đã có |
| TT26 | Sao lùn đỏ | tự dựng | nền sao Solar System Scope | 1 video: 015 | đã có |
| TT27 | Hành tinh Proxima b | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | 1 video: 015 | đã có |
| TT28 | Betelgeuse | tự dựng | nền sao Solar System Scope | 3 video: 019, 065, 080 | đã có |
| TT29 | Mặt Trời về già | tự dựng | nền sao Solar System Scope | 1 video: 062 | đã có |
| TT30 | Sao lùn trắng | tự dựng | nền sao Solar System Scope | 2 video: 062, 092 | đã có |
| TT31 | Sao lùn nâu | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | 1 video: 006 | đã có |
| TT32 | Sao neutron | tự dựng | nền sao Solar System Scope | 2 video: 008, 040 | đã có |
| TT33 | Hệ hai mặt trời | tự dựng | nền sao Solar System Scope | 1 video: 002 | đã có |
| TT34 | Hành tinh mồ côi | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | 1 video: 027 | đã có |
| TT35 | Siêu Trái Đất | lấy rồi sửa | Solar System Scope; PaleoDEM; nền sao Solar System Scope | 1 video: 034 | đã có |
| TT36 | Hành tinh kẹo bông | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | 1 video: 037 | đã có |
| TT37 | Hành tinh K2-18b | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | 1 video: 088 | đã có |
| TT38 | Hố đen có đĩa sáng | tự dựng | nền sao Solar System Scope | 7 video: 005, 020, 039, 071, 072, 076, 077 | đã có |
| TT39 | Cặp hố đen | tự dựng | nền sao Solar System Scope | 2 video: 005, 078 | đã có |
| TT40 | Chuẩn tinh TON 618 | tự dựng | nền sao Solar System Scope | 1 video: 039 | đã có |
| TT41 | Hố đen tí hon | tự dựng | nền sao Solar System Scope | 2 video: 067, 076 | đã có |
| TT42 | Lỗ sâu | lấy rồi sửa | ESA/Webb: carina; nền sao Solar System Scope | 1 video: 075 | đã có |
| TT43 | Ngân Hà | tự dựng | code trong repo | 5 video: 031, 063, 080, 082, 084 | đã có |
| TT44 | Thiên hà Andromeda | lấy rồi sửa | ESA/Hubble: Andromeda | 1 video: 063 | đã có |
| TT45 | Siêu tân tinh và tàn dư | lấy rồi sửa | ESA/Webb: cas-a | 3 video: 008, 019, 065 | đã có |
| TT46 | Tinh vân | lấy rồi sửa | ESA/Webb: carina | 2 video: 038, 080 | đã có |
| TT47 | Thiên hà xa, ảnh Webb | lấy rồi sửa | ESA/Webb: sau | 2 video: 038, 080 | đã có |
| TT48 | Sao Gliese 710 | lấy rồi sửa | Solar System Scope; PaleoDEM; nền sao Solar System Scope | 1 video: 070 | đã có |
| TT49 | Nền sao và dải Ngân Hà | tự dựng | nền sao Solar System Scope | tất cả video | đã có |

## MC: Mặt cắt

![Mặt cắt](bang-anh/MC.jpg)

| Mã | Tên | Cách có | Nguồn | Dùng cho | Trạng thái |
|---|---|---|---|---|---|
| MC01 | Trái Đất | lấy rồi sửa | Solar System Scope; PaleoDEM; nền sao Solar System Scope | 2 video: 001, 093 | đã có |
| MC02 | Mặt Trời | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | 3 video: 002, 010, 092 | đã có |
| MC03 | Mặt Trăng | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | 1 video: 003 | đã có |
| MC04 | Sao Thổ | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | 2 video: 004, 037 | đã có |
| MC05 | Sao Mộc | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | 2 video: 006, 048 | đã có |
| MC06 | Sao Hỏa | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | 1 video: 007 | đã có |
| MC07 | Sao neutron | tự dựng | nền sao Solar System Scope | 1 video: 008 | đã có |
| MC08 | Sao chổi | tự dựng | nền sao Solar System Scope | 1 video: 009 | đã có |
| MC09 | Europa | lấy rồi sửa | NASA 3D: ảnh europa; nền sao Solar System Scope | 2 video: 030, 047 | đã có |
| MC10 | Titan | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | 1 video: 041 | đã có |
| MC11 | Sao Diêm Vương | lấy rồi sửa | NASA 3D: ảnh diem_vuong; nền sao Solar System Scope | 1 video: 049 | đã có |

## TR: Trái Đất biến dạng

![Trái Đất biến dạng](bang-anh/TR.jpg)

| Mã | Tên | Cách có | Nguồn | Dùng cho | Trạng thái |
|---|---|---|---|---|---|
| TR01 | Đóng băng dần | lấy rồi sửa | Solar System Scope; PaleoDEM; nền sao Solar System Scope | 4 video: 011, 014, 027, 030 | đã có |
| TR02 | Tách làm hai | lấy rồi sửa | Solar System Scope; PaleoDEM; nền sao Solar System Scope | 1 video: 001 | đã có |
| TR03 | Nóng chảy | lấy rồi sửa | Solar System Scope; PaleoDEM; nền sao Solar System Scope | 2 video: 001, 061 | đã có |
| TR04 | Ngập triều | lấy rồi sửa | Solar System Scope; PaleoDEM; nền sao Solar System Scope | 4 video: 012, 016, 023, 032 | đã có |
| TR05 | Cạn biển | lấy rồi sửa | Solar System Scope; PaleoDEM; nền sao Solar System Scope | 3 video: 013, 029, 062 | đã có |
| TR06 | Có vành đai | lấy rồi sửa | Solar System Scope; PaleoDEM; nền sao Solar System Scope | 1 video: 017 | đã có |
| TR07 | Mất khí quyển | lấy rồi sửa | Solar System Scope; PaleoDEM; nền sao Solar System Scope | 1 video: 029 | đã có |
| TR08 | Chìm trong bóng tối | lấy rồi sửa | Solar System Scope; PaleoDEM; nền sao Solar System Scope | 3 video: 020, 027, 030 | đã có |
| TR09 | Nửa sáng nửa tối mãi mãi | lấy rồi sửa | Solar System Scope; PaleoDEM; nền sao Solar System Scope | 2 video: 015, 023 | đã có |
| TR10 | Thu nhỏ thành hạt cát, viên bi | lấy rồi sửa | Solar System Scope; PaleoDEM | 2 video: 031, 035 | đã có |
| TR11 | Phình to gấp đôi | lấy rồi sửa | Solar System Scope; PaleoDEM; nền sao Solar System Scope | 1 video: 034 | đã có |
| TR12 | Hiện đường sức từ | lấy rồi sửa | Solar System Scope; PaleoDEM; nền sao Solar System Scope | 2 video: 024, 066 | đã có |
| TR13 | Bản đồ thời khủng long | lấy rồi sửa | Solar System Scope; PaleoDEM; nền sao Solar System Scope | 3 video: 061, 079, 081 | đã có |
| TR14 | Gắn động cơ | lấy rồi sửa | Solar System Scope; PaleoDEM; nền sao Solar System Scope | 1 video: 096 | đã có |

## BC: Bối cảnh

![Bối cảnh](bang-anh/BC.jpg)

| Mã | Tên | Cách có | Nguồn | Dùng cho | Trạng thái |
|---|---|---|---|---|---|
| BC01 | Vỉa hè Hà Nội, quán trà đá | tự dựng | ambientCG: Asphalt025C, PavingStones128; HDRI Poly Haven: kloofendal_48d_partly_cloudy_puresky | 14 video: 011, 014, 020, 022, 027, 028, 030, 035, 036, 040, 066, 067, 073, 076 | đã có |
| BC02 | Hồ Gươm | tự dựng | HDRI Poly Haven: belfast_sunset_puresky; nền sao Solar System Scope | 5 video: 017, 031, 035, 093, 100 | đã có |
| BC03 | Phố đông, kẹt xe | lấy rồi sửa | Kenney: car-kit: colormap, car-kit: sedan, car-kit: suv, car-kit: taxi; ambientCG: Asphalt025C, PavingStones128; HDRI Poly Haven: kloofendal_48d_partly_cloudy_puresky | 6 video: 022, 023, 024, 033, 038, 074 | đã có |
| BC04 | Nhà người Việt, mâm cỗ Tết | tự dựng | ambientCG: Tiles101; HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 5 video: 011, 021, 051, 053, 090 | đã có |
| BC05 | Chợ | lấy rồi sửa | Kenney: food-kit: apple, food-kit: avocado, food-kit: banana, food-kit: beet và 31 thứ nữa; ambientCG: Concrete034; HDRI Poly Haven: kloofendal_48d_partly_cloudy_puresky; nền sao Solar System Scope | 3 video: 008, 056, 094 | đã có |
| BC06 | Bếp nhà | lấy rồi sửa | Kenney: food-kit: apple, food-kit: banana, food-kit: bowl-soup, food-kit: colormap; Poly Haven: pot_enamel_01, vintage_electric_kettle; ambientCG: Tiles101; HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 3 video: 029, 052, 092 | đã có |
| BC07 | Ven biển, đồng bằng ngập | tự dựng | HDRI Poly Haven: kloofendal_48d_partly_cloudy_puresky; nền sao Solar System Scope | 3 video: 012, 016, 032 | đã có |
| BC08 | Đồng quê nhìn trời đêm | tự dựng | nền sao Solar System Scope | 12 video: 003, 006, 012, 016, 017, 021, 063, 064, 065, 068, 070, 080 | đã có |
| BC09 | Biển đóng băng | tự dựng | ambientCG: Snow006; HDRI Poly Haven: snowy_field; nền sao Solar System Scope | 4 video: 011, 014, 027, 030 | đã có |
| BC10 | Đáy biển có miệng phun nóng | tự dựng | code trong repo | 2 video: 030, 047 | đã có |
| BC11 | Hầm trú ẩn | tự dựng | ambientCG: Concrete034 | 4 video: 014, 027, 030, 099 | đã có |
| BC12 | Trong trạm ISS | tự dựng | HDRI Poly Haven: studio_small_09 | 7 video: 022, 050, 052, 054, 055, 057, 059 | đã có |
| BC13 | Quỹ đạo quanh Trái Đất | lấy rồi sửa | NASA 3D: International Space Station (ISS) (A); Solar System Scope; PaleoDEM; nền sao Solar System Scope | 5 video: 001, 036, 050, 059, 069 | đã có |
| BC14 | Mặt đất Mặt Trăng | lấy rồi sửa | NASA 3D: Apollo Lunar Module; Solar System Scope; PaleoDEM | 9 video: 045, 053, 054, 056, 057, 060, 068, 094, 100 | đã có |
| BC15 | Sao Hỏa ngoài trời | lấy rồi sửa | NASA 3D: Ingenuity Mars Helicopter, Mars 2020 Perseverance Rover; ambientCG: Ground080; nền sao Solar System Scope | 9 video: 007, 028, 046, 051, 056, 058, 078, 089, 099 | đã có |
| BC16 | Căn cứ và nhà kính Sao Hỏa | tự dựng | ambientCG: Ground080; HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 4 video: 051, 057, 058, 099 | đã có |
| BC17 | Bờ hồ trên Titan | tự dựng | ambientCG: Ground054; nền sao Solar System Scope | 1 video: 041 | đã có |
| BC18 | Bầu trời Titan | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | 2 video: 016, 042 | đã có |
| BC19 | Mặt đất Sao Kim | tự dựng | nền sao Solar System Scope | 4 video: 013, 043, 044, 087 | đã có |
| BC20 | Thành phố trên mây Sao Kim | tự dựng | HDRI Poly Haven: belfast_sunset_puresky; nền sao Solar System Scope | 1 video: 043 | đã có |
| BC21 | Trong mây Sao Mộc | tự dựng | nền sao Solar System Scope | 1 video: 048 | đã có |
| BC22 | Trong mây Sao Thổ | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | 1 video: 004 | đã có |
| BC23 | Đồng băng Sao Diêm Vương | lấy rồi sửa | NASA 3D: ảnh charon; ambientCG: Snow006; nền sao Solar System Scope | 2 video: 018, 049 | đã có |
| BC24 | Mặt băng Europa | lấy rồi sửa | Solar System Scope; ambientCG: Snow006; nền sao Solar System Scope | 1 video: 047 | đã có |
| BC25 | Biển ngầm Europa | tự dựng | code trong repo | 1 video: 047 | đã có |
| BC26 | Bề mặt sao chổi | lấy rồi sửa | NASA 3D: Rosetta; nền sao Solar System Scope | 1 video: 009 | đã có |
| BC27 | Sát bề mặt sao neutron | tự dựng | nền sao Solar System Scope | 2 video: 008, 040 | đã có |
| BC28 | Bề mặt tiểu hành tinh | tự dựng | nền sao Solar System Scope | 2 video: 064, 097 | đã có |
| BC29 | Buồng lái tàu liên sao | lấy rồi sửa | Solar System Scope; HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 7 video: 036, 039, 070, 071, 072, 074, 075 | đã có |
| BC30 | Phòng điều khiển, họp báo | tự dựng | HDRI Poly Haven: studio_small_09 | 6 video: 046, 064, 066, 085, 087, 097 | đã có |
| BC31 | Đài thiên văn | tự dựng | nền sao Solar System Scope | 5 video: 077, 082, 083, 084, 088 | đã có |
| BC32 | Rừng khủng long | lấy rồi sửa | Poly Haven: fern_02; HDRI Poly Haven: kloofendal_48d_partly_cloudy_puresky; nền sao Solar System Scope | 3 video: 061, 079, 081 | đã có |
| BC33 | Đường hầm xuyên Trái Đất | tự dựng | code trong repo | 1 video: 093 | đã có |
| BC34 | Nam Cực, nhặt thiên thạch | tự dựng | ambientCG: Snow010A; HDRI Poly Haven: snowy_field; nền sao Solar System Scope | 2 video: 089, 094 | đã có |
| BC35 | Trong thang máy vũ trụ | lấy rồi sửa | Solar System Scope; PaleoDEM; nền sao Solar System Scope | 1 video: 095 | đã có |
| BC36 | Mặt đất siêu Trái Đất | lấy rồi sửa | Solar System Scope; ambientCG: Ground037; HDRI Poly Haven: kloofendal_48d_partly_cloudy_puresky; nền sao Solar System Scope | 2 video: 034, 086 | đã có |
| BC37 | Hành tinh dưới mặt trời đỏ | tự dựng | nền sao Solar System Scope | 2 video: 015, 086 | đã có |
| BC38 | Phòng thí nghiệm kỹ sư điên | lấy rồi sửa | Poly Haven: chemistry_set, industrial_microscope, metal_tool_chest, vintage_spacecraft_instrument; ambientCG: Concrete034; HDRI Poly Haven: studio_small_09 | 15 video: 002, 005, 010, 019, 025, 026, 035, 036, 037, 075, 076, 090, 091, 096, 098 | đã có |
| BC39 | Bãi động cơ khổng lồ | lấy rồi sửa | Kenney: car-kit: colormap, car-kit: truck, car-kit: van; HDRI Poly Haven: belfast_sunset_puresky; nền sao Solar System Scope | 1 video: 096 | đã có |
| BC40 | Bắc Cực | tự dựng | ambientCG: Snow010A; HDRI Poly Haven: snowy_field; nền sao Solar System Scope | 3 video: 017, 023, 024 | đã có |
| BC41 | Phòng xử án hành tinh | lấy rồi sửa | Solar System Scope; PaleoDEM; ambientCG: Planks023A; HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 2 video: 018, 049 | đã có |
| BC42 | Biển trên K2-18b | tự dựng | HDRI Poly Haven: belfast_sunset_puresky; nền sao Solar System Scope | 1 video: 088 | đã có |
| BC43 | Giữa đàn vệ tinh quanh Mặt Trời | tự dựng | HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 1 video: 098 | đã có |
| BC44 | Đáy biển cạn khô | tự dựng | ambientCG: Ground080; HDRI Poly Haven: kloofendal_48d_partly_cloudy_puresky; nền sao Solar System Scope | 3 video: 013, 029, 062 | đã có |

## NV: Nhân vật

![Nhân vật](bang-anh/NV.jpg)

| Mã | Tên | Cách có | Nguồn | Dùng cho | Trạng thái |
|---|---|---|---|---|---|
| NV01 | Chú Bảy bán trà đá | tự dựng | HDRI Poly Haven: studio_small_09 | 12 video: 011, 014, 020, 022, 027, 028, 029, 030, 066, 067, 073, 074 | đã có |
| NV02 | Cô bán thịt ngoài chợ | tự dựng | HDRI Poly Haven: studio_small_09 | 3 video: 008, 056, 094 | đã có |
| NV03 | Bà ngoại lo ngày Rằm | tự dựng | HDRI Poly Haven: studio_small_09 | 5 video: 003, 021, 051, 053, 068 | đã có |
| NV04 | Anh shipper | tự dựng | HDRI Poly Haven: studio_small_09 | 4 video: 023, 024, 074, 088 | đã có |
| NV05 | Em bé hay hỏi ngược | tự dựng | HDRI Poly Haven: studio_small_09 | 9 video: 002, 006, 010, 025, 031, 037, 044, 076, 080 | đã có |
| NV06 | Kỹ sư điên | tự dựng | HDRI Poly Haven: studio_small_09 | 15 video: 001, 005, 019, 026, 035, 036, 037, 075, 090, 091, 092, 095, 096, 098, 100 | đã có |
| NV07 | Phi hành gia Việt, áo không logo | tự dựng | HDRI Poly Haven: studio_small_09 | 25 video: 004, 007, 009, 039, 041, 042, 043, 044, 045, 046, 047, 048, 049, 050, 052, 054, 055, 057, 058, 059, 060, 071, 072, 075, 099 | đã có |
| NV08 | Người khổng lồ cao 100 km | lấy rồi sửa | Solar System Scope; PaleoDEM; nền sao Solar System Scope | 1 video: 033 | đã có |
| NV09 | Đám đông | tự dựng | HDRI Poly Haven: studio_small_09 | 6 video: 001, 022, 023, 064, 069, 085 | đã có |
| NV10 | Lính cứu hỏa | tự dựng | HDRI Poly Haven: studio_small_09 | 1 video: 092 | đã có |
| NV11 | Bác nông dân | tự dựng | HDRI Poly Haven: studio_small_09 | 2 video: 028, 058 | đã có |
| NV12 | Người dẫn họp báo | tự dựng | HDRI Poly Haven: studio_small_09 | 6 video: 064, 066, 085, 087, 088, 097 | đã có |
| NV13 | Cặp anh em sinh đôi | tự dựng | HDRI Poly Haven: studio_small_09 | 2 video: 072, 073 | đã có |
| NV14 | Người ngắm sao thời xưa | tự dựng | HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 2 video: 065, 080 | đã có |
| NV15 | Người ngoài hành tinh lùn, khỏe | tự dựng | HDRI Poly Haven: studio_small_09 | 2 video: 034, 086 | đã có |
| NV16 | Người ngoài hành tinh cao, mảnh | tự dựng | HDRI Poly Haven: studio_small_09 | 1 video: 086 | đã có |
| NV17 | Người ngoài hành tinh kiểu bạch tuộc | tự dựng | HDRI Poly Haven: studio_small_09 | 2 video: 084, 086 | đã có |
| NV18 | Người ngoài hành tinh cầm ống nhòm | tự dựng | HDRI Poly Haven: studio_small_09 | 5 video: 081, 082, 083, 084, 090 | đã có |
| NV19 | Khủng long bạo chúa | tự dựng | HDRI Poly Haven: studio_small_09 | 3 video: 061, 079, 081 | đã có |
| NV20 | Khủng long cổ dài | tự dựng | HDRI Poly Haven: studio_small_09 | 3 video: 061, 079, 081 | đã có |
| NV21 | Thằn lằn bay | tự dựng | HDRI Poly Haven: studio_small_09 | 2 video: 061, 079 | đã có |
| NV22 | Khủng long thông minh | tự dựng | HDRI Poly Haven: studio_small_09 | 1 video: 061 | đã có |
| NV23 | Sinh vật biển ngầm Europa | tự dựng | code trong repo | 2 video: 030, 047 | đã có |

## PT: Tàu, máy, xe

![Tàu, máy, xe](bang-anh/PT.jpg)

| Mã | Tên | Cách có | Nguồn | Dùng cho | Trạng thái |
|---|---|---|---|---|---|
| PT01 | Trạm ISS | lấy sẵn | NASA 3D: International Space Station (ISS) (A); HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 9 video: 001, 017, 022, 050, 052, 054, 055, 057, 059 | đã có |
| PT02 | Tên lửa Saturn V | lấy sẵn | NASA 3D: Saturn V; HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 3 video: 034, 045, 060 | đã có |
| PT03 | Tàu đáp Mặt Trăng Apollo | lấy sẵn | NASA 3D: Apollo Lunar Module; HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 3 video: 045, 060, 094 | đã có |
| PT04 | Voyager | lấy sẵn | NASA 3D: Voyager Probe (A); HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 4 video: 082, 083, 090, 091 | đã có |
| PT05 | Cassini và Huygens | lấy sẵn | NASA 3D: Cassini-Huygens (A); HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 3 video: 004, 016, 041 | đã có |
| PT06 | Rosetta | lấy sẵn | NASA 3D: Rosetta; HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 1 video: 009 | đã có |
| PT07 | Trực thăng Dragonfly | tự dựng | HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 1 video: 042 | đã có |
| PT08 | Trực thăng Ingenuity | lấy sẵn | NASA 3D: Ingenuity Mars Helicopter; HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 1 video: 046 | đã có |
| PT09 | Xe Perseverance | lấy sẵn | NASA 3D: Mars 2020 Perseverance Rover; HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 4 video: 007, 046, 078, 089 | đã có |
| PT10 | Xe Curiosity | lấy sẵn | NASA 3D: Curiosity Rover (MSL) (Clean); HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 2 video: 028, 058 | đã có |
| PT11 | Juno | lấy sẵn | NASA 3D: Juno (A); HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 2 video: 012, 048 | đã có |
| PT12 | Galileo | lấy sẵn | NASA 3D: Galileo; HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 2 video: 047, 048 | đã có |
| PT13 | New Horizons | lấy sẵn | NASA 3D: New Horizons; HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 2 video: 018, 049 | đã có |
| PT14 | Magellan | lấy sẵn | NASA 3D: Magellan; HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 2 video: 043, 087 | đã có |
| PT15 | Parker Solar Probe | lấy sẵn | NASA 3D: Parker Solar Probe; HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 2 video: 010, 091 | đã có |
| PT16 | DART | lấy sẵn | NASA 3D: Double Asteroid Redirection Test (DART); HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 1 video: 097 | đã có |
| PT17 | MAVEN | lấy rồi sửa | NASA 3D: Mars Atmosphere and Volatile EvolutioN (MAVEN) (A); HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 2 video: 024, 099 | đã có |
| PT18 | Kính Webb | lấy sẵn | NASA 3D: James Webb Space Telescope (A); HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 2 video: 038, 088 | đã có |
| PT19 | Kính Hubble | lấy sẵn | NASA 3D: Hubble Space Telescope (A); HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 2 video: 038, 063 | đã có |
| PT20 | Kính Chandra | lấy sẵn | NASA 3D: Chandra X-ray Observatory; HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 1 video: 078 | đã có |
| PT21 | SOHO | lấy sẵn | NASA 3D: Solar and Heliospheric Observatory; HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 2 video: 010, 066 | đã có |
| PT22 | Chảo thu tín hiệu 70 m | lấy sẵn | NASA 3D: 70-meter Dish; HDRI Poly Haven: studio_small_09 | 4 video: 077, 082, 083, 084 | đã có |
| PT23 | Bộ đồ phi hành gia | lấy sẵn | NASA 3D: Astronaut; HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 4 video: 045, 050, 059, 060 | đã có |
| PT24 | Gương phản xạ laser Apollo | tự dựng | HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 1 video: 068 | đã có |
| PT25 | Europa Clipper | tự dựng | HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 1 video: 047 | đã có |
| PT26 | Vệ tinh định vị GPS | tự dựng | HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 3 video: 017, 066, 072 | đã có |
| PT27 | Rác vũ trụ và đàn vệ tinh | lấy sẵn | NASA 3D: Satellite Kit; Solar System Scope; PaleoDEM; HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 3 video: 017, 036, 066 | đã có |
| PT28 | Tàu liên sao tự nghĩ ra | tự dựng | HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 7 video: 036, 039, 070, 071, 072, 074, 075 | đã có |
| PT29 | Khí cầu trên Sao Kim | tự dựng | HDRI Poly Haven: belfast_sunset_puresky | 1 video: 043 | đã có |
| PT30 | Cánh bay đeo tay | tự dựng | HDRI Poly Haven: studio_small_09 | 1 video: 042 | đã có |
| PT31 | Máy bay chở khách | tự dựng | HDRI Poly Haven: kloofendal_48d_partly_cloudy_puresky | 4 video: 022, 023, 059, 073 | đã có |
| PT32 | Xe máy, xe khách Việt Nam | tự dựng | HDRI Poly Haven: studio_small_09 | 6 video: 011, 022, 023, 024, 033, 074 | đã có |
| PT33 | Máy khoan lòng đất, khoan băng | tự dựng | HDRI Poly Haven: studio_small_09 | 2 video: 047, 093 | đã có |
| PT34 | Thang máy vũ trụ | lấy rồi sửa | Solar System Scope; PaleoDEM; HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 1 video: 095 | đã có |
| PT35 | Động cơ đẩy Trái Đất | tự dựng | HDRI Poly Haven: studio_small_09 | 1 video: 096 | đã có |
| PT36 | Tấm pin quanh Mặt Trời | tự dựng | nền sao Solar System Scope | 1 video: 098 | đã có |

## DV: Đồ vật

![Đồ vật](bang-anh/DV.jpg)

| Mã | Tên | Cách có | Nguồn | Dùng cho | Trạng thái |
|---|---|---|---|---|---|
| DV01 | Con dao khổng lồ | tự dựng | ambientCG: Planks023A; HDRI Poly Haven: studio_small_09 | 8 video: 001, 002, 003, 004, 005, 006, 007, 008 | đã có |
| DV02 | Bộ trà đá vỉa hè | tự dựng | HDRI Poly Haven: studio_small_09 | 6 video: 011, 014, 020, 027, 028, 030 | đã có |
| DV03 | Bát phở | tự dựng | HDRI Poly Haven: studio_small_09 | 2 video: 022, 029 | đã có |
| DV04 | Nồi và bánh chưng | lấy sẵn | Poly Haven: pot_enamel_01; HDRI Poly Haven: studio_small_09 | 3 video: 011, 051, 052 | đã có |
| DV05 | Cành đào, bao lì xì | tự dựng | HDRI Poly Haven: studio_small_09 | 4 video: 011, 021, 051, 053 | đã có |
| DV06 | Lịch âm, lịch treo tường | tự dựng | HDRI Poly Haven: studio_small_09 | 5 video: 011, 021, 044, 051, 068 | đã có |
| DV07 | Đồng hồ | lấy sẵn | Poly Haven: alarm_clock_01, mantel_clock_01; HDRI Poly Haven: studio_small_09 | 6 video: 011, 022, 027, 071, 072, 073 | đã có |
| DV08 | Điện thoại | tự dựng | HDRI Poly Haven: studio_small_09 | 6 video: 012, 024, 051, 059, 066, 088 | đã có |
| DV09 | Phin cà phê | tự dựng | HDRI Poly Haven: studio_small_09 | 1 video: 054 | đã có |
| DV10 | Cốc uống không trọng lực | tự dựng | HDRI Poly Haven: studio_small_09 | 2 video: 054, 057 | đã có |
| DV11 | Cân lò xo | tự dựng | HDRI Poly Haven: studio_small_09 | 2 video: 034, 056 | đã có |
| DV12 | Cân đĩa | tự dựng | HDRI Poly Haven: studio_small_09 | 1 video: 056 | đã có |
| DV13 | Que diêm, bật lửa | lấy sẵn | Poly Haven: vintage_lighter; HDRI Poly Haven: studio_small_09 | 2 video: 041, 053 | đã có |
| DV14 | Bình oxy | tự dựng | HDRI Poly Haven: studio_small_09 | 2 video: 041, 099 | đã có |
| DV15 | Vòi cứu hỏa, xô nước | lấy sẵn | Poly Haven: fire_hydrant; HDRI Poly Haven: studio_small_09 | 1 video: 092 | đã có |
| DV16 | Bồn tắm khổng lồ | lấy sẵn | Poly Haven: rubber_duck_toy; Solar System Scope; HDRI Poly Haven: studio_small_09 | 1 video: 037 | đã có |
| DV17 | Bộ bóng đúng tỉ lệ | lấy rồi sửa | Solar System Scope; HDRI Poly Haven: studio_small_09 | 1 video: 031 | đã có |
| DV18 | Viên bi hố đen | tự dựng | HDRI Poly Haven: studio_small_09; nền sao Solar System Scope | 1 video: 035 | đã có |
| DV19 | Hạt bụi, viên sỏi | tự dựng | HDRI Poly Haven: studio_small_09 | 1 video: 036 | đã có |
| DV20 | Ly trà sữa và ống hút | tự dựng | HDRI Poly Haven: studio_small_09 | 1 video: 100 | đã có |
| DV21 | Quả pháo hoa | tự dựng | HDRI Poly Haven: studio_small_09 | 1 video: 053 | đã có |
| DV22 | Quạt trần, quạt bàn | lấy sẵn | Poly Haven: ceiling_fan; HDRI Poly Haven: studio_small_09 | 2 video: 046, 055 | đã có |
| DV23 | Máy giặt | tự dựng | HDRI Poly Haven: studio_small_09 | 1 video: 040 | đã có |
| DV24 | Chậu rau muống | tự dựng | HDRI Poly Haven: studio_small_09 | 1 video: 058 | đã có |
| DV25 | Khoai tây, xà lách | tự dựng | HDRI Poly Haven: studio_small_09 | 1 video: 058 | đã có |
| DV26 | Vàng miếng | tự dựng | HDRI Poly Haven: studio_small_09 | 2 video: 008, 056 | đã có |
| DV27 | Đĩa vàng Voyager | tự dựng | HDRI Poly Haven: studio_small_09 | 1 video: 090 | đã có |
| DV28 | Lá cờ, dấu chân trên trăng | lấy sẵn | NASA 3D: ảnh dau_chan | 1 video: 060 | đã có |
| DV29 | Tivi cũ | lấy rồi sửa | Poly Haven: Television_01; HDRI Poly Haven: studio_small_09 | 3 video: 060, 082, 085 | đã có |
| DV30 | Túi ngủ treo tường | tự dựng | HDRI Poly Haven: studio_small_09 | 1 video: 055 | đã có |
| DV31 | Máy lọc nước tuần hoàn | tự dựng | HDRI Poly Haven: studio_small_09 | 1 video: 057 | đã có |
| DV32 | Kính hồng ngoại | tự dựng | HDRI Poly Haven: studio_small_09 | 1 video: 038 | đã có |
| DV33 | Gậy và bóng golf | tự dựng | HDRI Poly Haven: studio_small_09 | 1 video: 045 | đã có |
| DV34 | Hòn thiên thạch | tự dựng | HDRI Poly Haven: studio_small_09 | 3 video: 061, 089, 094 | đã có |
| DV35 | La bàn | lấy sẵn | Poly Haven: seadogs_compass; HDRI Poly Haven: studio_small_09 | 1 video: 024 | đã có |
| DV36 | Ô, kem chống nắng | tự dựng | HDRI Poly Haven: studio_small_09 | 1 video: 025 | đã có |
| DV37 | Cầu Long Biên | tự dựng | HDRI Poly Haven: belfast_sunset_puresky | 1 video: 017 | đã có |
| DV38 | Cuộn cáp | tự dựng | ambientCG: Planks023A; HDRI Poly Haven: studio_small_09 | 1 video: 095 | đã có |
| DV39 | Máy điện báo | tự dựng | ambientCG: Planks023A; HDRI Poly Haven: studio_small_09 | 1 video: 066 | đã có |
| DV40 | Tờ giấy gấp lỗ sâu | tự dựng | HDRI Poly Haven: studio_small_09 | 1 video: 075 | đã có |
| DV41 | Thùng phiếu | tự dựng | HDRI Poly Haven: studio_small_09 | 1 video: 049 | đã có |
| DV42 | Viên kim cương | tự dựng | HDRI Poly Haven: studio_small_09 | 2 video: 004, 062 | đã có |
| DV43 | Sợi mì | tự dựng | HDRI Poly Haven: studio_small_09 | 2 video: 008, 071 | đã có |
| DV44 | Bánh donut | tự dựng | HDRI Poly Haven: studio_small_09 | 1 video: 077 | đã có |
| DV45 | Bếp gas | lấy sẵn | Poly Haven: small_lpg_tank; HDRI Poly Haven: studio_small_09 | 2 video: 010, 092 | đã có |
| DV46 | Quả dưa hấu bổ đôi | tự dựng | HDRI Poly Haven: studio_small_09 | 2 video: 004, 007 | đã có |

## HU: Hiệu ứng

![Hiệu ứng](bang-anh/HU.jpg)

| Mã | Tên | Cách có | Nguồn | Dùng cho | Trạng thái |
|---|---|---|---|---|---|
| HU01 | Nổ lớn | tự dựng | nền sao Solar System Scope | 5 video: 008, 019, 061, 065, 092 | đã có |
| HU02 | Va chạm, mảnh vỡ bay | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | 7 video: 001, 003, 011, 032, 061, 094, 097 | đã có |
| HU03 | Băng lan | tự dựng | ambientCG: PavingStones128; HDRI Poly Haven: snowy_field | 4 video: 011, 014, 027, 030 | đã có |
| HU04 | Không khí hóa lỏng, thành tuyết | tự dựng | ambientCG: Snow010A; HDRI Poly Haven: snowy_field | 3 video: 011, 027, 030 | đã có |
| HU05 | Nước sôi trong chân không | tự dựng | HDRI Poly Haven: studio_small_09 | 2 video: 029, 100 | đã có |
| HU06 | Sóng thần, triều dâng | tự dựng | HDRI Poly Haven: kloofendal_48d_partly_cloudy_puresky; nền sao Solar System Scope | 5 video: 012, 016, 023, 032, 061 | đã có |
| HU07 | Gió bão | tự dựng | ambientCG: Asphalt025C; HDRI Poly Haven: kloofendal_48d_partly_cloudy_puresky; nền sao Solar System Scope | 3 video: 013, 023, 048 | đã có |
| HU08 | Lửa cháy rồi tắt | tự dựng | HDRI Poly Haven: studio_small_09 | 3 video: 041, 053, 092 | đã có |
| HU09 | Lửa hình cầu | tự dựng | code trong repo | 2 video: 052, 053 | đã có |
| HU10 | Nước bay lơ lửng | tự dựng | HDRI Poly Haven: studio_small_09 | 4 video: 022, 052, 054, 057 | đã có |
| HU11 | Mưa metan rơi chậm | tự dựng | HDRI Poly Haven: belfast_sunset_puresky; nền sao Solar System Scope | 2 video: 016, 041 | đã có |
| HU12 | Bay xuyên mây dày | tự dựng | nền sao Solar System Scope | 4 video: 004, 013, 043, 048 | đã có |
| HU13 | Sét | tự dựng | nền sao Solar System Scope | 2 video: 043, 048 | đã có |
| HU14 | Cực quang | tự dựng | ambientCG: Snow010A; nền sao Solar System Scope | 2 video: 024, 066 | đã có |
| HU15 | Gió Mặt Trời | lấy rồi sửa | Solar System Scope; PaleoDEM; nền sao Solar System Scope | 3 video: 024, 066, 099 | đã có |
| HU16 | Bề mặt Mặt Trời sôi | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | 5 video: 002, 010, 062, 091, 092 | đã có |
| HU17 | Bốc hơi thành đuôi | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | 4 video: 009, 018, 026, 070 | đã có |
| HU18 | Ánh sáng bẻ cong quanh hố đen | tự dựng | nền sao Solar System Scope | 8 video: 005, 020, 039, 067, 071, 072, 076, 077 | đã có |
| HU19 | Kéo thành sợi mì | tự dựng | nền sao Solar System Scope | 1 video: 071 | đã có |
| HU20 | Sao dồn về phía trước | tự dựng | nền sao Solar System Scope | 1 video: 074 | đã có |
| HU21 | Sóng hấp dẫn | tự dựng | nền sao Solar System Scope | 3 video: 005, 027, 078 | đã có |
| HU22 | Hạt sáng lạc đường | tự dựng | nền sao Solar System Scope | 1 video: 010 | đã có |
| HU23 | Đèn pha sao neutron | lấy rồi sửa | Solar System Scope; PaleoDEM; nền sao Solar System Scope | 2 video: 008, 040 | đã có |
| HU24 | Mưa sao băng | tự dựng | nền sao Solar System Scope | 4 video: 017, 026, 061, 070 | đã có |
| HU25 | Đất nứt, dung nham | tự dựng | nền sao Solar System Scope | 4 video: 001, 032, 061, 093 | đã có |
| HU26 | Bụi Mặt Trăng, bụi Sao Hỏa | tự dựng | code trong repo | 5 video: 028, 045, 046, 060, 094 | đã có |
| HU27 | Người rơi tự do | tự dựng | HDRI Poly Haven: kloofendal_48d_partly_cloudy_puresky; nền sao Solar System Scope | 5 video: 004, 048, 059, 071, 093 | đã có |
| HU28 | Phóng tên lửa | lấy rồi sửa | NASA 3D: Saturn V; nền sao Solar System Scope | 3 video: 034, 064, 091 | đã có |
| HU29 | Miệng lỗ sâu | lấy rồi sửa | ESA/Webb: carina; nền sao Solar System Scope | 1 video: 075 | đã có |
| HU30 | Hố đen bốc hơi | tự dựng | nền sao Solar System Scope | 1 video: 076 | đã có |
| HU31 | Thu phóng tỉ lệ | lấy rồi sửa | Solar System Scope; PaleoDEM | 5 video: 031, 033, 035, 039, 081 | đã có |
| HU32 | Cây mọc nhanh | tự dựng | HDRI Poly Haven: studio_small_09 | 3 video: 015, 058, 099 | đã có |
| HU33 | Viền khí quyển | lấy rồi sửa | Solar System Scope; PaleoDEM; nền sao Solar System Scope | tất cả video | đã có |
| HU34 | Sóng âm hiện hình | tự dựng | HDRI Poly Haven: studio_small_09 | 2 video: 078, 082 | đã có |
| HU35 | Đổi màu bầu trời | tự dựng | nền sao Solar System Scope | 5 video: 015, 016, 025, 028, 049 | đã có |

## DH: Đồ họa

![Đồ họa](bang-anh/DH.jpg)

| Mã | Tên | Cách có | Nguồn | Dùng cho | Trạng thái |
|---|---|---|---|---|---|
| DH01 | Thẻ tên chương | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | tất cả video | đã có |
| DH02 | Phụ đề | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | tất cả video | đã có |
| DH03 | Dấu SAI RỒI và chữ lật | lấy rồi sửa | Solar System Scope; PaleoDEM; nền sao Solar System Scope | tất cả video | đã có |
| DH04 | Bảng nguồn cuối phim | lấy rồi sửa | Solar System Scope; PaleoDEM; nền sao Solar System Scope | tất cả video | đã có |
| DH05 | Mẫu thumbnail | lấy rồi sửa | Solar System Scope; PaleoDEM; nền sao Solar System Scope | tất cả video | đã có |
| DH06 | Đồng hồ đếm | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | 9 video: 011, 022, 027, 029, 030, 048, 064, 093, 097 | đã có |
| DH07 | Nhiệt kế | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | 7 video: 011, 013, 014, 027, 030, 043, 093 | đã có |
| DH08 | Vòng quỹ đạo | tự dựng | nền sao Solar System Scope | 13 video: 011, 013, 014, 018, 020, 026, 051, 064, 067, 070, 091, 096, 097 | đã có |
| DH09 | So kích cỡ | lấy rồi sửa | Solar System Scope; PaleoDEM; nền sao Solar System Scope | 8 video: 012, 019, 031, 035, 037, 039, 040, 062 | đã có |
| DH10 | Thanh khoảng cách | tự dựng | nền sao Solar System Scope | 8 video: 031, 065, 081, 082, 083, 084, 088, 100 | đã có |
| DH11 | Bản đồ Việt Nam | lấy rồi sửa | Natural Earth: đường bờ Việt Nam; tọa độ hai quần đảo tự đặt | 5 video: 001, 016, 017, 032, 093 | đã có |
| DH12 | Quả địa cầu chỉ điểm | lấy rồi sửa | Solar System Scope; PaleoDEM; nền sao Solar System Scope | 5 video: 023, 027, 061, 069, 093 | đã có |
| DH13 | Mũi tên lực | tự dựng | HDRI Poly Haven: studio_small_09 | 5 video: 003, 032, 059, 069, 093 | đã có |
| DH14 | Thanh thời gian | lấy rồi sửa | Solar System Scope; PaleoDEM; nền sao Solar System Scope | 7 video: 062, 063, 068, 079, 081, 089, 090 | đã có |
| DH15 | Chỉ dẫn các lớp | tự dựng | nền sao Solar System Scope | 9 video: 001, 002, 003, 004, 007, 008, 041, 047, 048 | đã có |
| DH16 | Biểu đồ đơn giản | lấy rồi sửa | Solar System Scope; PaleoDEM; nền sao Solar System Scope | 5 video: 025, 057, 086, 087, 099 | đã có |
| DH17 | Bảng điểm thế vận hội Mặt Trăng | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | 1 video: 045 | đã có |
| DH18 | Khung tin nhắn | lấy rồi sửa | Solar System Scope; nền sao Solar System Scope | 3 video: 024, 083, 088 | đã có |

## AN: Nhạc nền

| Mã | Tên | Cách có | Nguồn | Dùng cho | Trạng thái |
|---|---|---|---|---|---|
| AN01 | Tò mò | tổng hợp hoặc CC0 | Kevin MacLeod (CC BY), hoặc tự tạo bằng code | tất cả video | chưa làm |
| AN02 | Hài nhẹ | tổng hợp hoặc CC0 | Kevin MacLeod (CC BY), hoặc tự tạo bằng code | tất cả video | chưa làm |
| AN03 | Căng thẳng | tổng hợp hoặc CC0 | Kevin MacLeod (CC BY), hoặc tự tạo bằng code | tất cả video | chưa làm |
| AN04 | Kỳ vĩ | tổng hợp hoặc CC0 | Kevin MacLeod (CC BY), hoặc tự tạo bằng code | tất cả video | chưa làm |
| AN05 | Bí ẩn | tổng hợp hoặc CC0 | Kevin MacLeod (CC BY), hoặc tự tạo bằng code | tất cả video | chưa làm |
| AN06 | Lạnh lẽo | tổng hợp hoặc CC0 | Kevin MacLeod (CC BY), hoặc tự tạo bằng code | 6 video: 011, 014, 027, 030, 047, 049 | chưa làm |
| AN07 | Gấp gáp | tổng hợp hoặc CC0 | Kevin MacLeod (CC BY), hoặc tự tạo bằng code | 8 video: 001, 011, 022, 029, 061, 064, 071, 097 | chưa làm |
| AN08 | Buồn, chia tay | tổng hợp hoặc CC0 | Kevin MacLeod (CC BY), hoặc tự tạo bằng code | 5 video: 021, 046, 062, 068, 090 | chưa làm |
| AN09 | Không khí Tết | tổng hợp hoặc CC0 | Kevin MacLeod (CC BY), hoặc tự tạo bằng code | 4 video: 011, 021, 051, 053 | chưa làm |
| AN10 | Dưới nước, sâu thẳm | tổng hợp hoặc CC0 | Kevin MacLeod (CC BY), hoặc tự tạo bằng code | 3 video: 030, 047, 088 | chưa làm |
| AN11 | Rùng rợn nhẹ | tổng hợp hoặc CC0 | Kevin MacLeod (CC BY), hoặc tự tạo bằng code | 5 video: 005, 039, 067, 071, 084 | chưa làm |
| AN12 | Kết phim | tổng hợp hoặc CC0 | Kevin MacLeod (CC BY), hoặc tự tạo bằng code | tất cả video | chưa làm |

## AT: Tiếng động

| Mã | Tên | Cách có | Nguồn | Dùng cho | Trạng thái |
|---|---|---|---|---|---|
| AT01 | Vút chuyển cảnh | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | tất cả video | chưa làm |
| AT02 | Chuông sai rồi | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | tất cả video | chưa làm |
| AT03 | Chuông đúng rồi | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | tất cả video | chưa làm |
| AT04 | Nhạc hiệu chuyển chương | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | tất cả video | chưa làm |
| AT05 | Tích tắc đồng hồ | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 11 video: 011, 022, 027, 029, 030, 048, 064, 072, 073, 093, 097 | chưa làm |
| AT06 | Nổ trầm | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 5 video: 008, 019, 061, 065, 092 | chưa làm |
| AT07 | Va chạm nặng | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 7 video: 001, 003, 011, 032, 061, 094, 097 | chưa làm |
| AT08 | Băng nứt | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 5 video: 011, 014, 027, 030, 047 | chưa làm |
| AT09 | Gió hú | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 7 video: 013, 014, 023, 027, 028, 049, 099 | chưa làm |
| AT10 | Sóng biển, sóng thần | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 5 video: 012, 016, 023, 032, 061 | chưa làm |
| AT11 | Nước nhỏ giọt | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 5 video: 047, 052, 054, 057, 058 | chưa làm |
| AT12 | Nước sôi | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 3 video: 029, 052, 100 | chưa làm |
| AT13 | Lửa cháy | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 4 video: 030, 041, 053, 092 | chưa làm |
| AT14 | Quẹt diêm | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 2 video: 041, 053 | chưa làm |
| AT15 | Sấm sét | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 2 video: 043, 048 | chưa làm |
| AT16 | Mưa rơi | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 3 video: 016, 041, 043 | chưa làm |
| AT17 | Đất rung | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 6 video: 001, 032, 061, 068, 069, 093 | chưa làm |
| AT18 | Còi báo động | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 5 video: 022, 023, 064, 066, 096 | chưa làm |
| AT19 | Tim đập | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 4 video: 029, 048, 071, 093 | chưa làm |
| AT20 | Hơi thở trong mũ | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 5 video: 041, 043, 045, 050, 071 | chưa làm |
| AT21 | Bộ đàm rè | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 5 video: 046, 050, 060, 082, 084 | chưa làm |
| AT22 | Bước chân trên bụi | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 4 video: 045, 046, 051, 060 | chưa làm |
| AT23 | Tàu rung | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 4 video: 034, 071, 074, 075 | chưa làm |
| AT24 | Động cơ gầm | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 4 video: 034, 064, 091, 096 | chưa làm |
| AT25 | Cửa khí mở | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 4 video: 050, 051, 057, 075 | chưa làm |
| AT26 | Cánh quạt trực thăng | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 2 video: 042, 046 | chưa làm |
| AT27 | Quạt máy | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 2 video: 046, 055 | chưa làm |
| AT28 | Máy giặt vắt | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 1 video: 040 | chưa làm |
| AT29 | Xe máy, còi xe | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 6 video: 011, 022, 023, 024, 033, 074 | chưa làm |
| AT30 | Tiếng chợ | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 3 video: 008, 056, 094 | chưa làm |
| AT31 | Rót trà đá, đá lạch cạch | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 6 video: 011, 014, 020, 027, 028, 030 | chưa làm |
| AT32 | Húp phở | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 2 video: 022, 029 | chưa làm |
| AT33 | Đồng xu, đếm tiền | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 4 video: 008, 056, 073, 094 | chưa làm |
| AT34 | Đám đông ồ lên | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 5 video: 001, 045, 064, 069, 085 | chưa làm |
| AT35 | Vỗ tay | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 3 video: 045, 049, 097 | chưa làm |
| AT36 | Gà gáy | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 4 video: 010, 023, 044, 050 | chưa làm |
| AT37 | Pháo hoa | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 2 video: 051, 053 | chưa làm |
| AT38 | Chuông giao thừa | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 4 video: 011, 044, 051, 053 | chưa làm |
| AT39 | Khủng long gầm | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 3 video: 061, 079, 081 | chưa làm |
| AT40 | Sinh vật lạ | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 4 video: 047, 084, 086, 088 | chưa làm |
| AT41 | Tiếng trầm quanh hố đen | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 8 video: 005, 020, 039, 067, 071, 072, 076, 077 | chưa làm |
| AT42 | Tiếng hai hố đen nhập nhau | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 2 video: 005, 078 | chưa làm |
| AT43 | Nhịp gõ của sao neutron | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 2 video: 008, 040 | chưa làm |
| AT44 | Mũi khoan | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 2 video: 047, 093 | chưa làm |
| AT45 | Dây cáp căng | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 1 video: 095 | chưa làm |
| AT46 | Điện xẹt | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 2 video: 024, 066 | chưa làm |
| AT47 | Máy ảnh chụp | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 2 video: 060, 077 | chưa làm |
| AT48 | Bong bóng dưới nước | tổng hợp hoặc CC0 | Kenney: Impact, Sci-Fi, Interface Sounds (CC0); Freesound CC0 | 4 video: 030, 047, 052, 088 | chưa làm |
