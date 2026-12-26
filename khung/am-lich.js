// Âm lịch Việt Nam (UTC+7), tính từ thời điểm trăng non và vị trí Mặt Trời.
// Công thức thiên văn: Jean Meeus, Astronomical Algorithms, chương 25, 27 và 49. Tự viết, không chép mã của ai.
const rad = Math.PI / 180, MUI = 7 / 24;
export function jdn(d, m, y) { const a = Math.floor((14 - m) / 12), b = y + 4800 - a, c = m + 12 * a - 3; return d + Math.floor((153 * c + 2) / 5) + 365 * b + Math.floor(b / 4) - Math.floor(b / 100) + Math.floor(b / 400) - 32045; }
export function tuJdn(j) { const a = j + 32044, b = Math.floor((4 * a + 3) / 146097), c = a - Math.floor((146097 * b) / 4), d = Math.floor((4 * c + 3) / 1461), e = c - Math.floor((1461 * d) / 4), m = Math.floor((5 * e + 2) / 153); return [e - Math.floor((153 * m + 2) / 5) + 1, m + 3 - 12 * Math.floor(m / 10), 100 * b + d - 4800 + Math.floor(m / 10)]; }
const deltaT = (y) => (y > 2005 && y < 2050 ? 62.92 + 0.32217 * (y - 2000) + 0.005589 * (y - 2000) ** 2 : 65); // giây
function trangNon(k) { // JDE của kỳ trăng non thứ k tính từ 6/1/2000
  const T = k / 1236.85, s = (x) => Math.sin(x * rad), E = 1 - 0.002516 * T - 0.0000074 * T * T;
  const J = 2451550.09766 + 29.530588861 * k + 0.00015437 * T * T - 0.00000015 * T ** 3;
  const M = 2.5534 + 29.1053567 * k - 0.0000014 * T * T, N = 201.5643 + 385.81693528 * k + 0.0107582 * T * T, F = 160.7108 + 390.67050284 * k - 0.0016118 * T * T, O = 124.7746 - 1.56375588 * k + 0.0020672 * T * T;
  return J - 0.4072 * s(N) + 0.17241 * E * s(M) + 0.01608 * s(2 * N) + 0.01039 * s(2 * F) + 0.00739 * E * s(N - M) - 0.00514 * E * s(N + M) + 0.00208 * E * E * s(2 * M) - 0.00111 * s(N - 2 * F) - 0.00057 * s(N + 2 * F) + 0.00056 * E * s(2 * N + M) - 0.00042 * s(3 * N) + 0.00042 * E * s(M + 2 * F) + 0.00038 * E * s(M - 2 * F) - 0.00024 * E * s(2 * N - M) - 0.00017 * s(O) + 0.000325 * s(299.77 + 0.107408 * k) + 0.000165 * s(251.88 + 0.016321 * k);
}
const ngayNon = (k) => { const j = trangNon(k); return Math.floor(j - deltaT(2000 + k / 12.3685) / 86400 + MUI + 0.5); };
function kinhDoMT(jd) { // kinh độ biểu kiến của Mặt Trời, độ
  const T = (jd - 2451545) / 36525, M = (357.52911 + 35999.05029 * T) * rad, L = 280.46646 + 36000.76983 * T + (1.914602 - 0.004817 * T) * Math.sin(M) + 0.019993 * Math.sin(2 * M) + 0.000289 * Math.sin(3 * M);
  return (((L - 0.00569 - 0.00478 * Math.sin((125.04 - 1934.136 * T) * rad)) % 360) + 360) % 360;
}
const cung = (ngay) => Math.floor(kinhDoMT(ngay - 0.5 - MUI + 0.0008) / 30); // trung khí ở đầu ngày
function thang11(y) { // kỳ trăng non mở đầu tháng 11 âm: tháng chứa đông chí
  let k = Math.floor((jdn(31, 12, y) - 2451550.1) / 29.530588861) + 1;
  while (cung(ngayNon(k)) >= 9 || ngayNon(k) > jdn(31, 12, y)) k--; return cung(ngayNon(k + 1)) >= 9 || cung(ngayNon(k + 1)) < 3 ? k : k + 1;
}
export function amLich(d, m, y) { // trả về [ngày, tháng, năm, nhuận]
  const j = jdn(d, m, y); let k = Math.floor((j - 2451550.1) / 29.530588861) + 1; while (ngayNon(k) > j) k--;
  let a = thang11(y - 1), b = thang11(y), nam = y; if (k >= b) { a = b; b = thang11(y + 1); nam = y + 1; }
  let nh = -1; if (b - a === 13) for (let i = 1; i < 13; i++) if (cung(ngayNon(a + i)) === cung(ngayNon(a + i + 1))) { nh = i; break; }
  let i = k - a, t = i + 11; if (nh > 0 && i >= nh) t--; const nhuan = i === nh; let th = ((t - 1) % 12) + 1; if (th >= 11 && i < 4) nam -= 1;
  return [j - ngayNon(k) + 1, th, nam, nhuan];
}
const CAN = 'Canh Tân Nhâm Quý Giáp Ất Bính Đinh Mậu Kỷ'.split(' '), CHI = 'Thân Dậu Tuất Hợi Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi'.split(' ');
export const canChi = (y) => `${CAN[y % 10]} ${CHI[y % 12]}`;
