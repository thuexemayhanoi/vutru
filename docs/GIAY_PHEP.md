# Giấy phép các nguồn

> File này do `tools/tao_tai_lieu.py` sinh ra từ `data/giay-phep.json`. Muốn sửa thì sửa JSON rồi chạy lại lệnh đó.

Cột **Bằng chứng** là ảnh chụp trang giấy phép, có ghi địa chỉ và giờ chụp ở trên cùng, hoặc văn bản giấy phép lấy từ chính gói phần mềm. Mã SHA-256 của từng ảnh nằm trong `docs/giay-phep/bang-chung.json`.

Đây là ghi chú để làm việc, không phải tư vấn pháp lý. Giấy phép có thể đổi, nên chụp lại trước khi dùng một nguồn lần đầu: `python3 tools/chup_giay_phep.py <mã>`.

## Năm điều dễ sai nhất

1. **ESA/Webb, ESA/Hubble, ESO:** nguồn phải hiện trong video. Chỉ ghi ở phần mô tả là không đủ.
2. **Video NASA:** tắt tiếng gốc, vì một số video có nhạc mua bản quyền. Cắt bỏ logo và người nhận ra được.
3. **ESA trang chính (esa.int):** không dùng cho kênh kiếm tiền, trừ ảnh ghi rõ CC BY-SA 3.0 IGO.
4. **Mô hình AI cùng tên khác bản:** FLUX.1 *schnell* được, FLUX.1 *dev* không. Depth Anything V2 *Small* được, *Base* không.
5. **Tệp mẫu 3D tải về:** dùng trong phim thì được, nhưng không đưa tệp vào repo công khai này. Quaternius cấm phát lại tệp mẫu, kể cả đã sửa.

## Hình ảnh, video, bản đồ

| Nguồn | Giấy phép | Dùng cho kênh kiếm tiền | Ghi nguồn | Lưu ý | Bằng chứng |
|---|---|---|---|---|---|
| NASA: ảnh, video, âm thanh | Nói chung không bị bản quyền tại Mỹ; cho dùng theo quy định của NASA | được | Nguồn: NASA | Không dùng logo. Không ngụ ý NASA bảo trợ. Ảnh có người nhận ra được, kể cả mặc đồ phi hành gia có tên trên áo, có thể phải xin phép. Ảnh ghi tên bên thứ ba phải xin họ | [ảnh chụp](giay-phep/nasa-hinh-anh.jpg) · [trang gốc](https://www.nasa.gov/nasa-brand-center/images-and-media/) |
| NASA: quy định cho nội dung mạng xã hội ngắn | Quy định viết cho đối tác của NASA | được | – | Trang này coi nội dung ngắn trên mạng xã hội thường là quảng bá: không có logo NASA, không có phi hành gia hay nhân viên đương nhiệm. Kênh mình theo luôn cho an toàn | [ảnh chụp](giay-phep/nasa-video-ngan.jpg) · [trang gốc](https://www.nasa.gov/collaborating-with-nasa/strategic-partnerships/) |
| NASA Scientific Visualization Studio | Theo quy định của NASA | được | Nguồn: NASA's Scientific Visualization Studio | Chép đúng dòng credit của từng trang | [ảnh chụp](giay-phep/nasa-svs.jpg) · [trang gốc](https://science.nasa.gov/svs/svs-faq) |
| ESA/Webb | CC BY 4.0 | được | Chép nguyên dòng credit dưới ảnh, ví dụ ESA/Webb, NASA & CSA | Ghi nguồn phải hiện TRONG video: chữ trên hình hoặc bảng nguồn cuối video. Chỉ để trong phần mô tả là không đủ. Không dùng logo; nhạc trên trang không thuộc giấy phép này | [ảnh chụp](giay-phep/esa-webb.jpg) · [trang gốc](https://esawebb.org/copyright/) |
| ESA/Hubble | CC BY 4.0 | được | Chép nguyên dòng credit dưới ảnh | Ghi nguồn phải hiện TRONG video: chữ trên hình hoặc bảng nguồn cuối video. Chỉ để trong phần mô tả là không đủ. Không dùng logo; nhạc trên trang không thuộc giấy phép này | [ảnh chụp](giay-phep/esa-hubble.jpg) · [trang gốc](https://esahubble.org/copyright/) |
| ESO: đài thiên văn châu Âu, có ảnh hố đen EHT | CC BY 4.0 | được | ESO/tên tác giả | Ghi nguồn phải hiện TRONG video: chữ trên hình hoặc bảng nguồn cuối video. Chỉ để trong phần mô tả là không đủ. Không dùng logo | [ảnh chụp](giay-phep/eso.jpg) · [trang gốc](https://www.eso.org/public/copyright/) |
| ESA: trang chính esa.int | Bản quyền ESA | không, trừ ảnh ghi CC BY-SA 3.0 IGO | – | Chỉ lấy ảnh có ghi rõ CC BY-SA 3.0 IGO; khi đó phải ghi nguồn, dẫn giấy phép và nói đã chỉnh sửa | [ảnh chụp](giay-phep/esa-trang-chinh.jpg) · [trang gốc](https://www.esa.int/Services/Terms_and_conditions) |
| JAXA: Nhật Bản | Bản quyền JAXA | phải xin phép trước | ©JAXA | Bỏ qua cho đỡ mất công | [ảnh chụp](giay-phep/jaxa.jpg) · [trang gốc](https://global.jaxa.jp/policy.html) |
| HiRISE: ảnh Sao Hỏa | Phạm vi công cộng | được | NASA/JPL/University of Arizona | – | [ảnh chụp](giay-phep/hirise.jpg) · [trang gốc](https://www.uahirise.org/media/usage.php) |
| Chandra: ảnh X-quang và âm thanh từ dữ liệu | Theo quy định của Chandra và NASA | được, xem từng ảnh | NASA/CXC/SAO | Ảnh ghép có dữ liệu ngoài NASA có thể phải xin riêng | [ảnh chụp](giay-phep/chandra.jpg) · [trang gốc](https://chandra.si.edu/photo/image_use.html) |
| Solar System Scope: bản đồ bề mặt hành tinh | CC BY 4.0 | được | Textures: Solar System Scope, CC BY 4.0 | Ceres, Haumea, Makemake, Eris là bề mặt tưởng tượng; vài vùng chưa chụp cũng được vẽ thêm | [ảnh chụp](giay-phep/solar-system-scope.jpg) · [trang gốc](https://www.solarsystemscope.com/textures/) |
| Poly Haven: ánh sáng, chất liệu, mô hình 3D | CC0 | được | Không bắt buộc | – | [ảnh chụp](giay-phep/poly-haven.jpg) · [trang gốc](https://polyhaven.com/license) |
| Kenney: mẫu 3D, hạt khói lửa, giao diện, tiếng động | CC0 | được | không bắt buộc | Không dùng logo Kenney. Trang xin ủng hộ trước khi tải, bấm "Continue without donating" là tải miễn phí | [ảnh chụp](giay-phep/kenney.jpg) · [trang gốc](https://kenney.nl/support) |
| Quaternius: nhân vật, khủng long, phố, tàu (viết tắt QAL) | Quaternius Asset License 1.0, cập nhật 28/8/2026. Trang từng bộ vẫn ghi CC0 | được | không bắt buộc | Cấm phát lại tệp mẫu, kể cả đã sửa, nên KHÔNG đưa tệp vào repo công khai này. Các bộ MegaKit và Universal chỉ lấy bản Standard, bản Source tính tiền | [ảnh chụp](giay-phep/quaternius.jpg) · [trang gốc](https://quaternius.com/license.html) |
| ambientCG: chất liệu băng, tuyết, dung nham | CC0 | được | không bắt buộc | – | [ảnh chụp](giay-phep/ambientcg.jpg) · [trang gốc](https://docs.ambientcg.com/license/) |
| NASA 3D Resources: tàu, xe, tiểu hành tinh | Trang kho ghi miễn phí, không bản quyền; vẫn theo quy định dùng hình của NASA | được | Mẫu 3D: NASA | Vài mẫu có logo hay chữ NASA, USA trên thân: che hoặc quay góc khác. Mẫu có tên người góp trong README của kho | [ảnh chụp](giay-phep/nasa-3d-resources.jpg) · [trang gốc](https://github.com/nasa/NASA-3D-Resources) |
| PaleoDEM: bản đồ độ cao Trái Đất hôm nay và thời cổ | CC BY 4.0 | được | Scotese, C.R. và Wright, N.M. (2018), PALEOMAP Paleodigital Elevation Models, Zenodo 5460860, CC BY 4.0, đã tô màu lại | Mọi cảnh có quả địa cầu của mình đều dùng bản đồ này để làm núi nổi, nên phim nào có Trái Đất cũng phải ghi. Màu lục địa cổ là phỏng đoán | [ảnh chụp](giay-phep/paleodem.jpg) · [trang gốc](https://zenodo.org/records/5460860) |
| Natural Earth: đường bờ biển, ranh giới | Phạm vi công cộng | được | Không bắt buộc. Nên ghi: Made with Natural Earth | Chỉ lấy đất liền và đảo gần bờ của Việt Nam. Hoàng Sa, Trường Sa tự đặt theo tọa độ, xem data/ban-do-viet-nam.json. Chủ kênh phải xem lại bản đồ trước khi đăng | [ảnh chụp](giay-phep/natural-earth.jpg) · [trang gốc](https://www.naturalearthdata.com/about/terms-of-use/) |
| Be Vietnam Pro: phông chữ | SIL Open Font License 1.1 | được | – | Tệp phông và giấy phép nằm trong khung/phong-chu/ | [ảnh chụp](giay-phep/be-vietnam-pro.jpg) · [trang gốc](https://github.com/bettergui/BeVietnamPro) |
| OpenGameArt: các bộ Quaternius tự đăng (CC0) | CC0, ghi trên từng trang bộ mẫu | được | Không bắt buộc | Đã tải để dự phòng, chưa món nào trong 276 món dùng tới | [ảnh chụp](giay-phep/opengameart-quaternius.jpg) · [trang gốc](https://opengameart.org/content/lowpoly-cars) |
| Giấy phép CC BY 4.0 là gì | CC BY 4.0 | được | Tên tác giả, đường dẫn giấy phép, ghi đã chỉnh sửa | – | [ảnh chụp](giay-phep/cc-by-4.jpg) · [trang gốc](https://creativecommons.org/licenses/by/4.0/) |

## Âm thanh

| Nguồn | Giấy phép | Dùng cho kênh kiếm tiền | Ghi nguồn | Lưu ý | Bằng chứng |
|---|---|---|---|---|---|
| Freesound: tiếng động | Tùy từng tệp | CC0 và CC BY được; CC BY-NC không | Tên tệp, tác giả, giấy phép | Đọc giấy phép của từng tệp | [ảnh chụp](giay-phep/freesound.jpg) · [trang gốc](https://freesound.org/help/faq/) |
| Kevin MacLeod: nhạc nền | CC BY 4.0 | được | Tên bài, Kevin MacLeod (incompetech.com), CC BY 4.0 | – | [ảnh chụp](giay-phep/incompetech.jpg) · [trang gốc](https://incompetech.com/music/royalty-free/faq.html) |

## Mô hình AI

| Nguồn | Giấy phép | Dùng cho kênh kiếm tiền | Ghi nguồn | Lưu ý | Bằng chứng |
|---|---|---|---|---|---|
| Z-Image Turbo: tạo ảnh AI | Apache-2.0 | được | Khai báo AI khi cảnh trông như thật | Cần GPU | [ảnh chụp](giay-phep/z-image.jpg) · [trang gốc](https://huggingface.co/Tongyi-MAI/Z-Image-Turbo) |
| FLUX.1 schnell: tạo ảnh AI | Apache-2.0 | được | Khai báo AI khi cảnh trông như thật | Không nhầm với FLUX.1 dev, bản đó phi thương mại | [ảnh chụp](giay-phep/flux-schnell.jpg) · [trang gốc](https://huggingface.co/black-forest-labs/FLUX.1-schnell) |
| Qwen-Image: tạo ảnh AI | Apache-2.0 | được | Khai báo AI khi cảnh trông như thật | Cần GPU | [ảnh chụp](giay-phep/qwen-image.jpg) · [trang gốc](https://huggingface.co/Qwen/Qwen-Image) |
| Wan 2.2 TI2V-5B: tạo video AI | Apache-2.0 | được | Khai báo AI khi cảnh trông như thật | Cần GPU | [ảnh chụp](giay-phep/wan-2-2.jpg) · [trang gốc](https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B) |
| Depth Anything V2 Small: biến ảnh tĩnh thành cảnh có chiều sâu | Apache-2.0 | được | – | Chỉ bản Small. Bản Base là CC BY-NC, cấm thương mại | [ảnh chụp](giay-phep/depth-anything-small.jpg) · [trang gốc](https://huggingface.co/depth-anything/Depth-Anything-V2-Small-hf) |

## Công cụ viết code

| Nguồn | Giấy phép | Dùng cho kênh kiếm tiền | Ghi nguồn | Lưu ý | Bằng chứng |
|---|---|---|---|---|---|
| VieNeu-TTS: giọng đọc tiếng Việt | Apache-2.0 | được | – | Không dùng 6 giọng v2 cũ (Binh, Tuyen, Vinh, Doan, Ly, Ngoc) vì phi thương mại | [văn bản](giay-phep/van-ban/vieneu-tts.txt) |
| REBOUND: mô phỏng quỹ đạo | GPL-3.0 | được, video làm ra là của mình | – | Nếu phát hành phần mềm có kèm REBOUND thì phải mở mã theo GPL | [văn bản](giay-phep/van-ban/rebound.txt) |
| Skyfield: vị trí hành tinh | MIT | được | – | – | [văn bản](giay-phep/van-ban/skyfield.txt) |
| Manim: hoạt hình sơ đồ | MIT | được | – | – | [văn bản](giay-phep/van-ban/manim.txt) |
| faster-whisper: phụ đề tự động | MIT | được | – | – | [văn bản](giay-phep/van-ban/faster-whisper.txt) |
| DepthFlow: ảnh tĩnh thành chuyển động 3D | AGPL-3.0 | được, video làm ra là của mình | – | Đừng sửa mã rồi mở thành dịch vụ web nếu không muốn công khai mã | [văn bản](giay-phep/van-ban/depthflow.txt) |
| three.js: dựng 3D trong trình duyệt | MIT | được | – | – | [văn bản](giay-phep/van-ban/three.txt) |
| three-globe: quả địa cầu 3D | MIT | được | – | – | [văn bản](giay-phep/van-ban/three-globe.txt) |
| HyperFrames: biến trang HTML thành MP4 | Apache-2.0 | được | – | – | [văn bản](giay-phep/van-ban/hyperframes.txt) |
| Astropy: tính toán thiên văn | BSD-3-Clause | được | – | – | [văn bản](giay-phep/van-ban/astropy.txt) |
| SpiceyPy: quỹ đạo tàu và hành tinh từ dữ liệu JPL | MIT | được | – | – | [văn bản](giay-phep/van-ban/spiceypy.txt) |
| MoviePy: cắt ghép video | MIT | được | – | – | [văn bản](giay-phep/van-ban/moviepy.txt) |
| Motion Canvas: hoạt hình bằng code | MIT | được | – | Bản mới nhất từ 12/2024, ít cập nhật | [văn bản](giay-phep/van-ban/motion-canvas.txt) |
| Remotion: dựng video bằng React | Giấy phép riêng | miễn phí cho cá nhân và công ty tới 3 người | – | – | [ảnh chụp](giay-phep/remotion.jpg) · [trang gốc](https://www.remotion.dev/docs/license/pricing) |
| SpaceEngine: phần mềm vũ trụ | Giấy phép riêng | bản thường không; bản PRO được | – | Kênh mình không dùng | [ảnh chụp](giay-phep/spaceengine.jpg) · [trang gốc](https://spaceengine.org/faq/) |
| three.quarks: lửa, khói, hạt bụi | MIT | được | giữ tệp giấy phép khi phát mã nguồn | – | [văn bản](giay-phep/van-ban/three-quarks.txt) |

## Quy định của YouTube

| Nguồn | Giấy phép | Dùng cho kênh kiếm tiền | Ghi nguồn | Lưu ý | Bằng chứng |
|---|---|---|---|---|---|
| YouTube: nội dung hàng loạt và dùng lại | Chính sách kiếm tiền | – | – | Mỗi video phải có ý, câu chuyện, cách kể riêng | [ảnh chụp](giay-phep/youtube-noi-dung-hang-loat.jpg) · [trang gốc](https://support.google.com/youtube/answer/1311392?hl=vi) |
| YouTube: khai báo nội dung AI | Chính sách | – | – | Cảnh trông như thật mà không có thật thì phải khai báo | [ảnh chụp](giay-phep/youtube-khai-bao-ai.jpg) · [trang gốc](https://support.google.com/youtube/answer/14328491?hl=vi) |

## Chưa chụp được

Các trang này từ chối máy chụp tự động ngày 27/12/2026. Mở bằng điện thoại rồi chụp tay, bỏ ảnh vào `docs/giay-phep/` trước khi dùng nguồn đó.

| Nguồn | Trang | Ghi chú |
|---|---|---|
| Blender | https://www.blender.org/about/license/ | Phần mềm GPL, phim làm ra thuộc về người làm |
| JPL: quy định dùng ảnh | https://www.jpl.nasa.gov/jpl-image-use-policy/ | Dùng ảnh JPL thì đọc thêm trang này |
| USGS: bản đồ hành tinh | https://www.usgs.gov/information-policies-and-instructions/copyrights-and-credits | Đã đọc nội dung: tài liệu do USGS làm thuộc phạm vi công cộng, ghi Credit: U.S. Geological Survey |
| Pexels | https://www.pexels.com/license/ | Chưa tự đọc |
| Pixabay | https://pixabay.com/service/license-summary/ | Chưa tự đọc |
| Shadertoy | https://www.shadertoy.com/terms | Theo báo cáo nghiên cứu, mặc định cấm kiếm tiền. Không dùng |
| Sketchfab | https://sketchfab.com/search?features=downloadable&type=models | Mỗi mẫu một giấy phép riêng. Lấy mẫu nào thì chụp trang mẫu đó, chỉ lấy CC0 hoặc CC BY, bỏ mẫu lấy từ game, phim, thương hiệu. Phải ghi tên tác giả với CC BY. Tải cần tài khoản miễn phí |
