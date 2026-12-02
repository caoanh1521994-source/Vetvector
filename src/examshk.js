/* ===== ĐỀ ÔN THI HỌC KÌ I TOÁN 10 · VĂN MIẾU – QUỐC TỬ GIÁM (tab "Ôn thi HKI") =====
   Cấu trúc mới (CV 7991), 90 phút, chấm tự động 10 điểm: Phần I 12 câu trắc nghiệm (3 điểm),
   Phần II 4 câu đúng/sai (4 điểm), Phần III 6 câu trả lời ngắn (3 điểm). Không có tự luận.
   Phạm vi: Chương I–V sách Kết nối tri thức (mệnh đề – tập hợp, BPT bậc nhất hai ẩn, hệ thức lượng,
   vectơ – tọa độ – tích vô hướng, thống kê). Câu hỏi chọn và biên tập lại từ đề kiểm tra cuối HKI năm học
   2025–2026 của các sở GD&ĐT và trường THPT (nguồn ghi ở trường src của từng câu, hiện trong lời giải);
   đáp án đã tính lại. Câu hỏi về hàm số bậc hai trong các đề gốc (thuộc học kì II sách KNTT) không lấy. */
const SRC_HK = {
  ams: "Trường THPT chuyên Hà Nội – Amsterdam (Hà Nội), đề kiểm tra cuối HKI năm học 2025–2026",
  kl: "Trường THPT Kim Liên (Hà Nội), đề kiểm tra cuối HKI năm học 2025–2026",
  vd: "Trường THPT Việt Đức (Hà Nội), đề kiểm tra cuối HKI năm học 2025–2026",
  pkk: "Trường THPT Phùng Khắc Khoan (Thạch Thất, Hà Nội), đề kiểm tra cuối HKI năm học 2025–2026",
  tphn: "Trường THPT Trần Phú (Hoàn Kiếm, Hà Nội), đề kiểm tra cuối HKI năm học 2025–2026",
  ltv: "Trường THPT Lương Thế Vinh (Hà Nội), đề kiểm tra cuối HKI năm học 2025–2026",
  hy: "Sở GD&ĐT Hưng Yên, đề khảo sát chất lượng cuối HKI năm học 2025–2026",
  tphcm: "Trường THPT Trần Phú (TP.HCM), đề kiểm tra cuối HKI năm học 2025–2026",
  bc: "Trường THPT Bình Chiểu (TP.HCM), đề kiểm tra cuối HKI năm học 2025–2026",
  mcu: "Trường THPT Marie Curie (TP.HCM), đề kiểm tra cuối HKI năm học 2025–2026",
  nan: "Trường THPT Nguyễn An Ninh (TP.HCM), đề kiểm tra cuối HKI năm học 2025–2026",
};
const hkSrc = (k, item, note) => Object.assign(item, { src: SRC_HK[k] + (note ? ` (${note})` : "") });

const EXAMS_HK = [
/* ======================= ĐỀ ÔN THI HKI SỐ 1 ======================= */
{ id: "h1", kind: "hk", title: "Đề ôn thi HKI số 1",
from: "Trường THPT chuyên Hà Nội – Amsterdam, THPT Kim Liên, THPT Phùng Khắc Khoan (Hà Nội); Sở GD&ĐT Hưng Yên",
mc: [
  hkSrc("ams", mc(R`Mệnh đề phủ định của mệnh đề "\(1985+40=2025\)" là`,
    [R`"\(1985+40\ne 2025\)"`, R`"\(1985+40>2025\)"`, R`"\(1985+40<2025\)"`, R`"\(1985+40\ge 2025\)"`],
    R`Phủ định của mệnh đề "\(a=b\)" là "\(a\ne b\)". Các mệnh đề "\(>\)", "\(<\)", "\(\ge\)" không phải là phủ định của "\(=\)".`)),
  hkSrc("ams", mc(R`Cho hai tập hợp \(A=[-3;4)\) và \(B=(-1;+\infty)\). Tập hợp \(A\setminus B\) là`,
    [R`\([-3;-1]\)`, R`\([-3;-1)\)`, R`\((-1;4)\)`, R`\([-3;+\infty)\)`],
    R`\(A\setminus B\) gồm các số thuộc A nhưng không thuộc B: \(-3\le x<4\) và \(x\le -1\). Vậy \(A\setminus B=[-3;-1]\) (điểm \(-1\) không thuộc B nên vẫn được giữ lại).`)),
  hkSrc("ams", mc(R`Điểm nào sau đây không thuộc miền nghiệm của bất phương trình \(19x-12y\ge 25\)?`,
    [R`\((0;-2)\)`, R`\((1;-1)\)`, R`\((2;0)\)`, R`\((3;1)\)`],
    R`Thay tọa độ vào vế trái \(19x-12y\): với \((0;-2)\) được \(24<25\) nên không thỏa mãn; với \((1;-1)\), \((2;0)\), \((3;1)\) lần lượt được 31; 38; 45, đều \(\ge 25\).`)),
  hkSrc("ams", mc(R`Với \(0^\circ<\alpha<90^\circ\), giá trị của biểu thức \(\tan\alpha\cdot\tan(90^\circ-\alpha)\) bằng`,
    [R`\(1\)`, R`\(0\)`, R`\(-1\)`, R`\(\tan^2\alpha\)`],
    R`Hai góc phụ nhau: \(\tan(90^\circ-\alpha)=\cot\alpha\). Do đó \(\tan\alpha\cdot\tan(90^\circ-\alpha)=\tan\alpha\cdot\cot\alpha=1\).`)),
  hkSrc("kl", mc(R`Cho tam giác ABC có \(AB=5\) cm, \(AC=8\) cm và \(\widehat{BAC}=60^\circ\). Độ dài cạnh BC bằng`,
    [R`7 cm`, R`\(7\sqrt2\) cm`, R`\(7\sqrt3\) cm`, R`\(\sqrt{129}\) cm`],
    R`Định lí côsin: \(BC^2=AB^2+AC^2-2\cdot AB\cdot AC\cdot\cos60^\circ=25+64-2\cdot5\cdot8\cdot\frac12=49\). Vậy \(BC=7\) cm.`)),
  hkSrc("ams", mc(R`Cho hai điểm phân biệt A, B. Tập hợp các điểm M sao cho \(\overrightarrow{AM}\) cùng hướng với \(\overrightarrow{AB}\) là`,
    [R`tia AB`, R`đường thẳng AB`, R`đoạn thẳng AB`, R`tia BA`],
    R`\(\overrightarrow{AM}\) cùng hướng với \(\overrightarrow{AB}\) khi M nằm trên đường thẳng AB, cùng phía với B đối với A (M có thể ở xa hơn B). Khi \(M\equiv A\), \(\overrightarrow{AM}=\vec0\) cùng hướng với mọi vectơ. Vậy tập hợp các điểm M là tia AB.`)),
  hkSrc("ams", mc(R`Cho tứ giác ABCD thỏa mãn \(\overrightarrow{AB}=\overrightarrow{DC}\). Khẳng định nào sau đây sai?`,
    [R`\(\overrightarrow{AC}=\overrightarrow{BD}\)`, R`\(\overrightarrow{AD}=\overrightarrow{BC}\)`, R`ABCD là hình bình hành`, R`\(|\overrightarrow{AB}|=|\overrightarrow{CD}|\)`],
    R`\(\overrightarrow{AB}=\overrightarrow{DC}\) nên ABCD là hình bình hành, suy ra \(\overrightarrow{AD}=\overrightarrow{BC}\) và \(AB=CD\). Hai đường chéo AC, BD cắt nhau tại trung điểm mỗi đường nên \(\overrightarrow{AC}\), \(\overrightarrow{BD}\) không cùng phương, khẳng định \(\overrightarrow{AC}=\overrightarrow{BD}\) sai.`)),
  hkSrc("kl", mc(R`Cho tam giác ABC có trọng tâm G, M là trung điểm của BC. Đẳng thức nào sau đây đúng?`,
    [R`\(\overrightarrow{GB}+\overrightarrow{GC}=2\overrightarrow{GM}\)`, R`\(\overrightarrow{GB}+\overrightarrow{GC}=2\overrightarrow{GA}\)`, R`\(\overrightarrow{GB}+\overrightarrow{GC}=\overrightarrow{GA}\)`, R`\(\overrightarrow{GB}+\overrightarrow{GC}=\overrightarrow{GM}\)`],
    R`M là trung điểm của BC nên với mọi điểm G ta có \(\overrightarrow{GB}+\overrightarrow{GC}=2\overrightarrow{GM}\) (quy tắc trung điểm).`)),
  hkSrc("ams", mc(R`Trong mặt phẳng tọa độ Oxy, cho \(\vec u=(4;-2)\) và \(\vec v=(-1;3)\). Tọa độ của vectơ \(\vec u-2\vec v\) là`,
    [R`\((6;-8)\)`, R`\((2;4)\)`, R`\((5;-5)\)`, R`\((3;1)\)`],
    R`\(2\vec v=(-2;6)\), do đó \(\vec u-2\vec v=(4+2;-2-6)=(6;-8)\).`)),
  hkSrc("kl", mc(R`Trong mặt phẳng tọa độ Oxy, cho \(\vec a=(4;3)\) và \(\vec b=(1;7)\). Góc giữa hai vectơ \(\vec a\) và \(\vec b\) bằng`,
    [R`\(45^\circ\)`, R`\(90^\circ\)`, R`\(60^\circ\)`, R`\(30^\circ\)`],
    R`\(\cos(\vec a,\vec b)=\frac{4\cdot1+3\cdot7}{\sqrt{4^2+3^2}\cdot\sqrt{1^2+7^2}}=\frac{25}{5\cdot5\sqrt2}=\frac{\sqrt2}{2}\). Vậy góc giữa hai vectơ bằng \(45^\circ\).`)),
  hkSrc("ams", mc(R`Kết quả đo nhiệt độ của một phòng thí nghiệm được ghi là 22 °C ± 1 °C. Khẳng định nào sau đây đúng?`,
    [R`Độ chính xác của phép đo là 1 °C.`, R`Nhiệt độ thực tế của phòng bằng đúng 22 °C.`, R`Nhiệt độ thực tế của phòng bằng đúng 23 °C.`, R`Sai số tương đối của phép đo bằng 1%.`],
    R`Cách viết \(a\pm d\) cho biết số gần đúng \(a=22\) với độ chính xác \(d=1\): nhiệt độ thực tế nằm trong đoạn \([21;23]\) (°C), không biết chính xác bằng bao nhiêu. Sai số tương đối không vượt quá \(\frac{1}{22}\approx4{,}5\%\).`)),
  hkSrc("ams", mc(R`Cho mẫu số liệu: 30; 15; 22; 19; 24. Nếu bổ sung thêm hai giá trị 20 và 23 vào mẫu số liệu thì`,
    [R`số trung vị không đổi, số trung bình thay đổi.`, R`số trung vị và số trung bình đều không đổi.`, R`số trung vị và số trung bình đều thay đổi.`, R`số trung vị thay đổi, số trung bình không đổi.`],
    R`Mẫu ban đầu sắp xếp: 15; 19; 22; 24; 30 có trung vị 22, trung bình \(\frac{110}{5}=22\). Mẫu mới: 15; 19; 20; 22; 23; 24; 30 có trung vị vẫn là 22, trung bình \(\frac{153}{7}\approx21{,}86\). Vậy trung vị không đổi, trung bình thay đổi.`)),
],
tf: [
  hkSrc("ams", tf(R`Cho hai tập hợp \(A=[-5;2]\) và \(B=(-3;3)\).`,
    [[R`\(A\cup B=[-3;2)\).`, false],
     [R`\(A\cap B=[-3;2]\).`, false],
     [R`\(A\setminus B=[-5;-3]\).`, true],
     [R`\(\mathbb R\setminus(A\cup B)=(-\infty;-5]\cup[3;+\infty)\).`, false]],
    R`a) \(A\cup B=[-5;3)\). Sai.
b) \(A\cap B=(-3;2]\) (\(-3\notin B\)). Sai.
c) Các số thuộc A mà không thuộc B: \(-5\le x\le -3\), tức \(A\setminus B=[-5;-3]\). Đúng.
d) \(\mathbb R\setminus(A\cup B)=(-\infty;-5)\cup[3;+\infty)\); điểm \(-5\) thuộc A nên không thuộc phần bù. Sai.`)),
  hkSrc("ams", tf(R`Cho tam giác ABC có \(BC=16\), \(AB=10\) và \(\widehat{ABC}=60^\circ\).`,
    [[R`\(\cos A=\frac17\).`, true],
     [R`\(AC=14\).`, true],
     [R`\(T=3\cos B-2\cos A+\cos C=3\).`, false],
     [R`Bán kính đường tròn ngoại tiếp tam giác ABC bằng \(\frac{14\sqrt3}{3}\).`, true]],
    R`b) \(AC^2=AB^2+BC^2-2\cdot AB\cdot BC\cos60^\circ=100+256-160=196\Rightarrow AC=14\). Đúng.
a) \(\cos A=\frac{AB^2+AC^2-BC^2}{2\cdot AB\cdot AC}=\frac{100+196-256}{280}=\frac17\). Đúng.
c) \(\cos C=\frac{BC^2+AC^2-AB^2}{2\cdot BC\cdot AC}=\frac{256+196-100}{448}=\frac{11}{14}\). \(T=\frac32-\frac27+\frac{11}{14}=2\). Sai.
d) \(R=\frac{AC}{2\sin B}=\frac{14}{\sqrt3}=\frac{14\sqrt3}{3}\). Đúng.`)),
  hkSrc("ams", tf(R`Cho tam giác ABC và điểm I nằm trên cạnh BC sao cho \(BI=4IC\).`,
    [[R`Hai vectơ \(\overrightarrow{IB}\) và \(\overrightarrow{IC}\) cùng hướng.`, false],
     [R`\(\overrightarrow{IB}=-4\overrightarrow{IC}\).`, true],
     [R`\(\overrightarrow{AI}-\overrightarrow{CI}=\overrightarrow{CA}\).`, false],
     [R`\(\overrightarrow{AI}=\frac15\overrightarrow{AB}+\frac45\overrightarrow{AC}\).`, true]],
    R`a) I nằm giữa B và C nên \(\overrightarrow{IB}\), \(\overrightarrow{IC}\) ngược hướng. Sai.
b) Ngược hướng và \(IB=4IC\) nên \(\overrightarrow{IB}=-4\overrightarrow{IC}\). Đúng.
c) \(\overrightarrow{AI}-\overrightarrow{CI}=\overrightarrow{AI}+\overrightarrow{IC}=\overrightarrow{AC}\ne\overrightarrow{CA}\). Sai.
d) \(\overrightarrow{BI}=\frac45\overrightarrow{BC}\) nên \(\overrightarrow{AI}=\overrightarrow{AB}+\frac45(\overrightarrow{AC}-\overrightarrow{AB})=\frac15\overrightarrow{AB}+\frac45\overrightarrow{AC}\). Đúng.`)),
  hkSrc("pkk", tf(R`Thời gian chờ xe buýt (đơn vị: phút) của 10 học sinh được ghi lại như sau: 1; 4; 5; 6; 6; 8; 10; 11; 12; 25.`,
    [[R`Không có học sinh nào phải chờ quá 30 phút.`, true],
     [R`Thời gian chờ trung bình là 8 phút.`, false],
     [R`Khoảng tứ phân vị của mẫu số liệu bằng 5.`, false],
     [R`Phương sai của mẫu số liệu bằng 39,36.`, true]],
    R`a) Giá trị lớn nhất là 25 phút. Đúng.
b) \(\overline{x}=\frac{88}{10}=8{,}8\) phút. Sai.
c) Nửa dưới 1; 4; 5; 6; 6 có \(Q_1=5\); nửa trên 8; 10; 11; 12; 25 có \(Q_3=11\). \(\Delta_Q=6\). Sai.
d) \(s^2=\frac{1}{10}\sum(x_i-8{,}8)^2=\frac{393{,}6}{10}=39{,}36\). Đúng.`)),
],
sa: [
  hkSrc("ams", num(R`Lớp 10A có 28 học sinh giỏi Toán, 15 học sinh giỏi Văn và 7 học sinh giỏi cả hai môn Toán và Văn. Hỏi lớp 10A có bao nhiêu học sinh giỏi ít nhất một trong hai môn đó?`, 36,
    R`Gọi T, V là tập học sinh giỏi Toán, giỏi Văn. \(|T\cup V|=|T|+|V|-|T\cap V|=28+15-7=36\).`)),
  hkSrc("ams", num(R`Một gia đình cần ít nhất 900 g chất prôtêin và 400 g chất lipit trong thức ăn mỗi ngày. Mỗi kilôgam thịt bò chứa 800 g prôtêin và 200 g lipit; mỗi kilôgam thịt lợn chứa 600 g prôtêin và 400 g lipit. Gia đình chỉ mua nhiều nhất 1,6 kg thịt bò và 1,1 kg thịt lợn; giá 1 kg thịt bò là 45 nghìn đồng, 1 kg thịt lợn là 35 nghìn đồng. Chi phí mua thịt ít nhất mỗi ngày là bao nhiêu nghìn đồng?`, 51.5,
    R`Gọi x, y (kg) là lượng thịt bò, thịt lợn. Điều kiện: \(0\le x\le1{,}6\), \(0\le y\le1{,}1\), \(0{,}8x+0{,}6y\ge0{,}9\Leftrightarrow 4x+3y\ge4{,}5\), \(0{,}2x+0{,}4y\ge0{,}4\Leftrightarrow x+2y\ge2\). Miền nghiệm là tứ giác với các đỉnh \((0{,}6;0{,}7)\), \((1{,}6;0{,}2)\), \((1{,}6;1{,}1)\), \((0{,}3;1{,}1)\). Chi phí \(T=45x+35y\) lần lượt bằng 51,5; 79; 110,5; 52. Chi phí ít nhất 51,5 nghìn đồng (mua 0,6 kg thịt bò và 0,7 kg thịt lợn).`, .001)),
  hkSrc("hy", num(R`Bác Minh dự định trồng ngô và khoai lang trên một mảnh đất có diện tích 5 nghìn m². Trồng 1 nghìn m² ngô cần 4 ngày công và thu được 3 triệu đồng; trồng 1 nghìn m² khoai lang cần 6 ngày công và thu được 4 triệu đồng. Bác Minh chỉ có thể sử dụng không quá 24 ngày công cho việc trồng ngô và khoai lang. Số tiền nhiều nhất bác Minh có thể thu được là bao nhiêu triệu đồng?`, 17,
    R`Gọi x, y (nghìn m²) là diện tích trồng ngô, khoai lang. Điều kiện: \(x\ge0,\ y\ge0,\ x+y\le5,\ 4x+6y\le24\). Miền nghiệm là tứ giác với các đỉnh \(O(0;0)\), \((5;0)\), \((3;2)\), \((0;4)\). Số tiền \(F=3x+4y\) lần lượt bằng 0; 15; 17; 16. Nhiều nhất 17 triệu đồng (trồng 3 nghìn m² ngô, 2 nghìn m² khoai lang).`)),
  hkSrc("ams", num(R`Một máy bay bay từ TP Hồ Chí Minh đến Đà Nẵng, quãng đường bay thẳng dài 605 km. Do thời tiết xấu, ngay khi cất cánh máy bay bị lệch \(10^\circ\) so với đường bay thẳng ban đầu và giữ nguyên hướng đó trong 15 phút với vận tốc trung bình 820 km/h. Sau đó máy bay phải đổi hướng một góc \(\alpha\) để bay thẳng tới Đà Nẵng. Tính \(\alpha\) (đơn vị: độ, làm tròn đến hàng đơn vị).`, 15,
    R`Gọi A (TP HCM), B (Đà Nẵng), C là vị trí máy bay sau 15 phút: \(AC=820\cdot0{,}25=205\) km, \(AB=605\) km, \(\widehat{CAB}=10^\circ\). \(BC^2=205^2+605^2-2\cdot205\cdot605\cos10^\circ\Rightarrow BC\approx404{,}7\) km. Góc \(\widehat{ACB}\) là góc tù: \(\cos\widehat{ACB}=\frac{AC^2+BC^2-AB^2}{2\cdot AC\cdot BC}\approx-0{,}966\Rightarrow\widehat{ACB}\approx165^\circ\). Góc đổi hướng \(\alpha=180^\circ-\widehat{ACB}\approx15^\circ\).`)),
  hkSrc("kl", num(R`Cho hai vectơ \(\vec a,\vec b\) có \(|\vec a|=6\), \(|\vec b|=8\) và góc giữa chúng bằng \(60^\circ\). Tính \(|2\vec a-3\vec b|\) (làm tròn đến hàng đơn vị).`, 21,
    R`\(\vec a\cdot\vec b=6\cdot8\cdot\cos60^\circ=24\). \(|2\vec a-3\vec b|^2=4|\vec a|^2-12\,\vec a\cdot\vec b+9|\vec b|^2=144-288+576=432\). Vậy \(|2\vec a-3\vec b|=\sqrt{432}\approx20{,}78\approx21\).`)),
  hkSrc("ams", num(R`Cho mẫu số liệu: 38; 38; 24; 47; 43; 70; 22; 48; 48; 37. Mẫu số liệu có bao nhiêu giá trị bất thường?`, 1,
    R`Sắp xếp: 22; 24; 37; 38; 38; 43; 47; 48; 48; 70. Nửa dưới có \(Q_1=37\), nửa trên có \(Q_3=48\), \(\Delta_Q=11\). Giá trị bất thường nằm ngoài \([Q_1-1{,}5\Delta_Q;\ Q_3+1{,}5\Delta_Q]=[20{,}5;64{,}5]\): chỉ có giá trị 70. Vậy có 1 giá trị bất thường.`)),
] },

/* ======================= ĐỀ ÔN THI HKI SỐ 2 ======================= */
{ id: "h2", kind: "hk", title: "Đề ôn thi HKI số 2",
from: "Trường THPT Kim Liên, THPT Việt Đức, THPT Phùng Khắc Khoan (Hà Nội); Sở GD&ĐT Hưng Yên; THPT Nguyễn An Ninh, THPT Bình Chiểu (TP.HCM)",
mc: [
  hkSrc("kl", mc(R`Câu nào sau đây không phải là mệnh đề?`,
    [R`Trường Kim Liên đẹp quá!`, R`5 là số nguyên tố.`, R`\(\pi+1<4\).`, R`Phương trình \(3x^2-x-4=0\) có nghiệm nguyên.`],
    R`Câu cảm thán không khẳng định điều gì nên không có tính đúng sai, không phải mệnh đề. Ba câu còn lại đều là mệnh đề: "5 là số nguyên tố" đúng; "\(\pi+1<4\)" sai vì \(\pi+1\approx4{,}14\); phương trình \(3x^2-x-4=0\) có nghiệm nguyên \(x=-1\) nên mệnh đề cuối đúng.`)),
  hkSrc("kl", mc(R`Cho hai tập hợp \(X=\{1;2;4;7;9\}\) và \(Y=\{-1;0;7;10\}\). Tập hợp \(X\cup Y\) có bao nhiêu phần tử?`,
    [R`8`, R`7`, R`9`, R`10`],
    R`\(X\cup Y=\{-1;0;1;2;4;7;9;10\}\) có 8 phần tử (phần tử 7 chung chỉ tính một lần).`)),
  hkSrc("kl", mc(R`Điểm nào sau đây không thuộc miền nghiệm của hệ bất phương trình \(\begin{cases}2x+3y-1>0\\ 5x-y+4<0\end{cases}\)?`,
    [R`\((0;0)\)`, R`\((-3;4)\)`, R`\((-2;4)\)`, R`\((-1;4)\)`],
    R`Với \((0;0)\): \(2\cdot0+3\cdot0-1=-1>0\) sai. Với \((-3;4)\): \(5>0\) và \(-15<0\); với \((-2;4)\): \(7>0\) và \(-10<0\); với \((-1;4)\): \(9>0\) và \(-5<0\), đều thỏa mãn hệ.`)),
  hkSrc("kl", mc(R`Cho góc \(\alpha\) thỏa mãn \(\cos\alpha=\frac12\). Giá trị của biểu thức \(P=3\sin^2\alpha+4\cos^2\alpha\) bằng`,
    [R`\(\frac{13}{4}\)`, R`\(\frac{15}{4}\)`, R`\(\frac{11}{4}\)`, R`\(\frac74\)`],
    R`\(P=3(1-\cos^2\alpha)+4\cos^2\alpha=3+\cos^2\alpha=3+\frac14=\frac{13}{4}\).`)),
  hkSrc("vd", mc(R`Diện tích của tam giác có độ dài ba cạnh là 5, 7, 8 bằng`,
    [R`\(10\sqrt3\)`, R`\(20\sqrt3\)`, R`\(5\sqrt3\)`, R`\(10\sqrt2\)`],
    R`Nửa chu vi \(p=\frac{5+7+8}{2}=10\). Công thức Heron: \(S=\sqrt{10\cdot5\cdot3\cdot2}=\sqrt{300}=10\sqrt3\).`)),
  hkSrc("vd", mc(R`Trong mặt phẳng tọa độ Oxy, cho \(\vec u=(1;2)\) và \(\vec v=(-2;2)\). Côsin của góc giữa hai vectơ \(\vec u\) và \(\vec v\) bằng`,
    [R`\(\frac{\sqrt{10}}{10}\)`, R`\(-\frac{\sqrt{10}}{10}\)`, R`\(\frac{3\sqrt{10}}{10}\)`, R`\(\frac{\sqrt{10}}{5}\)`],
    R`\(\cos(\vec u,\vec v)=\frac{1\cdot(-2)+2\cdot2}{\sqrt5\cdot\sqrt8}=\frac{2}{2\sqrt{10}}=\frac{\sqrt{10}}{10}\).`)),
  hkSrc("vd", mc(R`Trong mặt phẳng tọa độ Oxy, cho \(A(1;2)\), \(B(-2;6)\). Điểm M nằm trên trục Oy sao cho ba điểm A, B, M thẳng hàng có tọa độ là`,
    [R`\(\left(0;\frac{10}{3}\right)\)`, R`\((0;3)\)`, R`\(\left(0;-\frac{10}{3}\right)\)`, R`\(\left(\frac{10}{3};0\right)\)`],
    R`\(M(0;m)\). \(\overrightarrow{AB}=(-3;4)\), \(\overrightarrow{AM}=(-1;m-2)\). A, B, M thẳng hàng khi \(\frac{-1}{-3}=\frac{m-2}{4}\Leftrightarrow m-2=\frac43\Leftrightarrow m=\frac{10}{3}\).`)),
  hkSrc("vd", mc(R`Cho hình bình hành ABCD. Đẳng thức nào sau đây đúng?`,
    [R`\(\overrightarrow{BA}+\overrightarrow{BC}=\overrightarrow{BD}\)`, R`\(\overrightarrow{BA}+\overrightarrow{BC}=\overrightarrow{AC}\)`, R`\(\overrightarrow{AB}+\overrightarrow{AD}=\overrightarrow{BD}\)`, R`\(\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{BD}\)`],
    R`Quy tắc hình bình hành tại đỉnh B: \(\overrightarrow{BA}+\overrightarrow{BC}=\overrightarrow{BD}\). Còn \(\overrightarrow{AB}+\overrightarrow{AD}=\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}\).`)),
  hkSrc("vd", mc(R`Trong mặt phẳng tọa độ Oxy, vectơ \(\vec u=2\vec j-5\vec i\) có tọa độ là`,
    [R`\((-5;2)\)`, R`\((2;-5)\)`, R`\((-5;-2)\)`, R`\((5;2)\)`],
    R`\(\vec u=x\vec i+y\vec j\Leftrightarrow\vec u=(x;y)\). Ở đây \(\vec u=-5\vec i+2\vec j\) nên \(\vec u=(-5;2)\).`)),
  hkSrc("vd", mc(R`Cho số gần đúng \(a=8\,141\,378\) với độ chính xác \(d=300\). Số quy tròn của a là`,
    [R`8 141 000`, R`8 141 400`, R`8 140 000`, R`8 141 378`],
    R`Độ chính xác \(d=300\) nhỏ hơn 1 đơn vị hàng nghìn nhưng không nhỏ hơn 1 đơn vị hàng trăm, nên quy tròn a đến hàng nghìn: \(8\,141\,000\).`)),
  hkSrc("kl", mc(R`Chiều cao (đơn vị: cm) của 9 học sinh là: 164; 159; 170; 166; 163; 168; 170; 158; 162. Khoảng biến thiên R của mẫu số liệu bằng`,
    [R`12`, R`11`, R`10`, R`9`],
    R`\(R=x_{\max}-x_{\min}=170-158=12\).`)),
  hkSrc("pkk", mc(R`Tứ phân vị thứ nhất \(Q_1\) của mẫu số liệu 2; 2; 4; 5; 7; 8; 9; 10 bằng`,
    [R`3`, R`2`, R`4`, R`8,5`],
    R`Mẫu có 8 giá trị đã sắp xếp. Nửa dưới 2; 2; 4; 5 có trung vị \(Q_1=\frac{2+4}{2}=3\). (8,5 là \(Q_3\).)`)),
],
tf: [
  hkSrc("hy", tf(R`Một trò chơi chọn ô chữ: nếu chọn được chữ X thì người chơi được cộng 3 điểm, nếu chọn được chữ Y thì bị trừ 1 điểm. Người chơi chỉ chiến thắng khi đạt được số điểm tối thiểu là 20. Gọi x, y lần lượt là số lần người chơi chọn được chữ X và chữ Y.`,
    [[R`Người chơi chọn được chữ X 8 lần và chữ Y 3 lần thì không đủ điểm giành chiến thắng.`, false],
     [R`Tổng số điểm người chơi được cộng khi chọn chữ X là 3x, tổng số điểm bị trừ khi chọn chữ Y là y.`, true],
     [R`Người chơi chọn được chữ X 7 lần và chữ Y 1 lần thì vừa đủ điểm giành chiến thắng.`, true],
     [R`Bất phương trình bậc nhất hai ẩn mô tả tình huống người chơi chiến thắng là \(3x-y\ge19\).`, false]],
    R`Số điểm đạt được là \(3x-y\); điều kiện chiến thắng: \(3x-y\ge20\).
a) \(3\cdot8-3=21\ge20\): đủ điểm chiến thắng. Sai.
b) Mỗi lần chọn X được 3 điểm, mỗi lần chọn Y bị trừ 1 điểm. Đúng.
c) \(3\cdot7-1=20\): vừa đủ 20 điểm. Đúng.
d) Bất phương trình đúng là \(3x-y\ge20\); với \(3x-y=19\) người chơi chưa thắng. Sai.`)),
  hkSrc("vd", tf(R`Cho tam giác ABC có \(\widehat{ABC}=120^\circ\), \(BC=7\) và \(AC=13\).`,
    [[R`Bán kính đường tròn ngoại tiếp tam giác ABC bằng \(\frac{13\sqrt3}{3}\).`, true],
     [R`Đường cao BH của tam giác có độ dài \(\frac{26\sqrt3}{3}\).`, false],
     [R`\(AB=9\).`, false],
     [R`Diện tích hình tròn nội tiếp tam giác ABC bằng \(3\pi\).`, true]],
    R`a) \(R=\frac{AC}{2\sin B}=\frac{13}{\sqrt3}=\frac{13\sqrt3}{3}\). Đúng.
c) Đặt \(AB=c\): \(169=c^2+49-2\cdot7c\cos120^\circ=c^2+7c+49\Rightarrow c^2+7c-120=0\Rightarrow c=8\). Sai.
b) \(S=\frac12\cdot8\cdot7\cdot\sin120^\circ=14\sqrt3\), \(BH=\frac{2S}{AC}=\frac{28\sqrt3}{13}\). Sai.
d) \(p=\frac{7+8+13}{2}=14\), \(r=\frac Sp=\sqrt3\), diện tích hình tròn nội tiếp \(\pi r^2=3\pi\). Đúng.`)),
  hkSrc("kl", tf(R`Trong mặt phẳng tọa độ Oxy, cho tam giác ABC có \(A(3;-2)\), \(B(2;5)\), \(C(-1;1)\).`,
    [[R`Gọi M là trung điểm của AC, khi đó \(\overrightarrow{AC}\cdot\overrightarrow{BM}=-12\).`, false],
     [R`\(BC=5\).`, true],
     [R`Đường thẳng AB cắt trục hoành tại điểm \(I\left(\frac{17}{9};0\right)\).`, false],
     [R`Tam giác ABC vuông tại C.`, true]],
    R`a) \(M\left(1;-\frac12\right)\), \(\overrightarrow{AC}=(-4;3)\), \(\overrightarrow{BM}=\left(-1;-\frac{11}{2}\right)\): \(\overrightarrow{AC}\cdot\overrightarrow{BM}=4-\frac{33}{2}=-12{,}5\). Sai.
b) \(\overrightarrow{BC}=(-3;-4)\), \(BC=5\). Đúng.
c) \(I(x;0)\) thuộc AB khi \(\overrightarrow{AI}=(x-3;2)\) cùng phương \(\overrightarrow{AB}=(-1;7)\): \(\frac{x-3}{-1}=\frac27\Rightarrow x=\frac{19}{7}\). Sai.
d) \(\overrightarrow{CA}=(4;-3)\), \(\overrightarrow{CB}=(3;4)\), \(\overrightarrow{CA}\cdot\overrightarrow{CB}=12-12=0\). Đúng.`)),
  hkSrc("nan", tf(R`Điểm thi môn Toán của học sinh lớp 10A được thống kê như sau: có 7 học sinh được 5 điểm, 5 học sinh được 6 điểm, 10 học sinh được 7 điểm, 12 học sinh được 8 điểm, 4 học sinh được 9 điểm và 2 học sinh được 10 điểm.`,
    [[R`Lớp 10A có 40 học sinh.`, true],
     [R`Điểm trung bình của lớp là 7,175.`, true],
     [R`Mốt của mẫu số liệu là 7.`, false],
     [R`Phương sai của mẫu số liệu xấp xỉ 1,94 (làm tròn đến hàng phần trăm).`, true]],
    R`a) \(n=7+5+10+12+4+2=40\). Đúng.
b) \(\overline{x}=\frac{5\cdot7+6\cdot5+7\cdot10+8\cdot12+9\cdot4+10\cdot2}{40}=\frac{287}{40}=7{,}175\). Đúng.
c) Điểm 8 có tần số lớn nhất (12) nên mốt là 8. Sai.
d) \(s^2=\frac{1}{40}\sum n_i x_i^2-\overline{x}^2=\frac{2137}{40}-7{,}175^2\approx1{,}94\). Đúng.`, ), "chuyển câu tính phương sai thành câu đúng/sai"),
],
sa: [
  hkSrc("kl", num(R`Một trường có 46 lớp tham gia ngày hội trò chơi dân gian. Có 26 lớp đăng kí kéo co, 18 lớp đăng kí nhảy bao bố và 38 lớp đăng kí ít nhất một trong hai trò chơi này. Hỏi có bao nhiêu lớp chỉ đăng kí đúng một trò chơi?`, 32,
    R`Số lớp đăng kí cả hai trò: \(26+18-38=6\). Số lớp chỉ đăng kí đúng một trò: \(38-6=32\).`)),
  hkSrc("hy", num(R`Lúc 6 giờ sáng, bạn Trí đi từ nhà (điểm A) đến trường (điểm B), phải leo lên dốc AC rồi xuống dốc CB. Đoạn AB nằm ngang dài 800 m, \(\widehat{CAB}=7^\circ\), \(\widehat{CBA}=5^\circ\). Tốc độ lên dốc là 4 km/h, tốc độ xuống dốc là 19 km/h. Trí đến trường lúc 6 giờ a phút b giây (b làm tròn đến hàng đơn vị, \(0\le a,b<60\)). Tính \(a+b\).`, 37,
    R`\(\widehat{ACB}=168^\circ\). Định lí sin: \(AC=\frac{800\sin5^\circ}{\sin168^\circ}\approx335{,}36\) m, \(CB=\frac{800\sin7^\circ}{\sin168^\circ}\approx468{,}93\) m. Thời gian: \(\frac{0{,}33536}{4}+\frac{0{,}46893}{19}\approx0{,}10852\) giờ \(\approx390{,}7\) giây \(\approx6\) phút 31 giây. Vậy \(a=6\), \(b=31\), \(a+b=37\).`)),
  hkSrc("kl", num(R`Để đo chiều cao một tòa tháp, người ta đứng tại hai điểm A và C cách nhau 12 m, thẳng hàng với chân B của tháp (C gần tháp hơn A), rồi đo góc nâng nhìn lên đỉnh tháp được lần lượt là \(32^\circ\) và \(42^\circ\). Tính chiều cao của tháp (đơn vị: mét, làm tròn đến hàng phần mười).`, 24.5,
    R`Gọi h là chiều cao tháp: \(AB=h\cot32^\circ\), \(CB=h\cot42^\circ\), \(AC=AB-CB=h(\cot32^\circ-\cot42^\circ)=12\). Suy ra \(h=\frac{12}{\cot32^\circ-\cot42^\circ}\approx24{,}5\) m.`, .051)),
  hkSrc("pkk", num(R`Ba lực \(\vec F_1=\overrightarrow{MA}\), \(\vec F_2=\overrightarrow{MB}\), \(\vec F_3=\overrightarrow{MC}\) cùng tác động vào một vật tại điểm M và vật đứng yên. Biết \(|\vec F_1|=|\vec F_2|=20\sqrt3\) N và \(\widehat{AMB}=60^\circ\). Tính cường độ của lực \(\vec F_3\) (đơn vị: N).`, 60,
    R`Vật đứng yên nên \(\vec F_3=-(\vec F_1+\vec F_2)\). Hình bình hành dựng trên MA, MB là hình thoi có góc \(60^\circ\), đường chéo \(|\vec F_1+\vec F_2|=2\cdot20\sqrt3\cdot\cos30^\circ=60\). Vậy \(|\vec F_3|=60\) N.`)),
  hkSrc("vd", num(R`Trong mặt phẳng tọa độ Oxy (đơn vị trên mỗi trục là kilômét), một con tàu xuất phát từ \(A(3;2)\), chuyển động thẳng đều với vectơ vận tốc \(\vec v=(3;4)\) (mỗi giờ tàu dịch chuyển theo vectơ \(\vec v\)). Sau 2 giờ tàu đến vị trí \(M(x;y)\). Tính \(x\cdot y\).`, 90,
    R`\(\overrightarrow{AM}=2\vec v=(6;8)\) nên \(M(3+6;2+8)=(9;10)\). Vậy \(x\cdot y=90\).`)),
  hkSrc("bc", num(R`Nhiệt độ (°C) lúc 12 giờ trưa trong 10 ngày liên tiếp được ghi lại: 23; 24; 24; 32; 29; 25; 24; 23; 25; 26. Tính khoảng tứ phân vị của mẫu số liệu.`, 2,
    R`Sắp xếp: 23; 23; 24; 24; 24; 25; 25; 26; 29; 32. Nửa dưới 23; 23; 24; 24; 24 có \(Q_1=24\); nửa trên 25; 25; 26; 29; 32 có \(Q_3=26\). \(\Delta_Q=26-24=2\).`)),
] },

/* ======================= ĐỀ ÔN THI HKI SỐ 3 ======================= */
{ id: "h3", kind: "hk", title: "Đề ôn thi HKI số 3",
from: "Trường THPT Phùng Khắc Khoan (Hà Nội); THPT Trần Phú, THPT Bình Chiểu, THPT Marie Curie, THPT Nguyễn An Ninh (TP.HCM)",
mc: [
  hkSrc("pkk", mc(R`Với a, b là các số thực, mệnh đề nào sau đây đúng?`,
    [R`Nếu a là số nguyên tố lớn hơn 2 thì a là số lẻ.`, R`Nếu a chia hết cho 9 thì a chia hết cho 2.`, R`Nếu \(a<b\) thì \(a^2<b^2\).`, R`Nếu ABCD là hình chữ nhật thì \(AC\perp BD\).`],
    R`Số nguyên tố chẵn duy nhất là 2, nên số nguyên tố lớn hơn 2 là số lẻ. Các mệnh đề khác sai: 9 không chia hết cho 2; \(-3<1\) nhưng \(9>1\); hình chữ nhật không phải hình vuông có hai đường chéo không vuông góc.`)),
  hkSrc("pkk", mc(R`Tập hợp \(A=\{x\in\mathbb Z\mid -2<x\le 3\}\) có bao nhiêu phần tử?`,
    [R`5`, R`6`, R`4`, R`3`],
    R`\(A=\{-1;0;1;2;3\}\) có 5 phần tử (\(-2\) không thuộc A vì bất đẳng thức chặt).`)),
  hkSrc("pkk", mc(R`Bất phương trình nào sau đây là bất phương trình bậc nhất hai ẩn?`,
    [R`\(5x-y<0\)`, R`\(x^2+y\ge1\)`, R`\(3x-2y+1=0\)`, R`\(xy+3y>5\)`],
    R`Bất phương trình bậc nhất hai ẩn có dạng \(ax+by<c\) (hoặc \(>,\le,\ge\)) với a, b không đồng thời bằng 0. \(x^2\), \(xy\) không bậc nhất; \(3x-2y+1=0\) là phương trình.`)),
  hkSrc("tphcm", mc(R`Điểm nào sau đây thuộc miền nghiệm của hệ bất phương trình \(\begin{cases}0{,}25x+0{,}5y\le75\\ 0{,}6x+0{,}2y\le90\\ x\ge0\\ y\ge0\end{cases}\)?`,
    [R`\((100;80)\)`, R`\((0;160)\)`, R`\((200;150)\)`, R`\((40;400)\)`],
    R`Với \((100;80)\): \(25+40=65\le75\) và \(60+16=76\le90\). Các điểm còn lại vi phạm bất phương trình thứ nhất: \(80>75\); \(125>75\); \(210>75\).`)),
  hkSrc("pkk", mc(R`Cho góc \(\alpha\) thỏa mãn \(\sin\alpha=\frac13\) và \(90^\circ<\alpha<180^\circ\). Giá trị của \(\cos\alpha\) bằng`,
    [R`\(-\frac{2\sqrt2}{3}\)`, R`\(\frac{2\sqrt2}{3}\)`, R`\(-\frac89\)`, R`\(\frac89\)`],
    R`\(\cos^2\alpha=1-\frac19=\frac89\). Góc tù nên \(\cos\alpha<0\), \(\cos\alpha=-\frac{2\sqrt2}{3}\).`)),
  hkSrc("tphcm", mc(R`Cho tam giác ABC có \(AB=3\), \(AC=4\) và \(\widehat{BAC}=30^\circ\). Diện tích tam giác ABC bằng`,
    [R`3`, R`6`, R`12`, R`\(3\sqrt3\)`],
    R`\(S=\frac12\cdot AB\cdot AC\cdot\sin A=\frac12\cdot3\cdot4\cdot\frac12=3\).`)),
  hkSrc("bc", mc(R`Cho tam giác ABC có nửa chu vi p, bán kính đường tròn nội tiếp r và diện tích S. Khẳng định nào sau đây đúng?`,
    [R`\(S=pr\)`, R`\(S=\frac12pr\)`, R`\(S=\frac{p}{4r}\)`, R`\(S=2pr\)`],
    R`Chia tam giác thành ba tam giác nhỏ có chung đỉnh là tâm đường tròn nội tiếp, chiều cao bằng r: \(S=\frac12r(a+b+c)=pr\).`)),
  hkSrc("pkk", mc(R`Cho hình vuông ABCD. Vectơ nào sau đây bằng vectơ-không?`,
    [R`\(\overrightarrow{AB}-\overrightarrow{DC}\)`, R`\(\overrightarrow{AB}+\overrightarrow{DC}\)`, R`\(\overrightarrow{AC}-\overrightarrow{BD}\)`, R`\(\overrightarrow{AC}+\overrightarrow{BD}\)`],
    R`ABCD là hình vuông nên \(\overrightarrow{AB}=\overrightarrow{DC}\), do đó \(\overrightarrow{AB}-\overrightarrow{DC}=\vec0\). Còn \(\overrightarrow{AB}+\overrightarrow{DC}=2\overrightarrow{AB}\), \(\overrightarrow{AC}-\overrightarrow{BD}=2\overrightarrow{AB}\), \(\overrightarrow{AC}+\overrightarrow{BD}=2\overrightarrow{AD}\).`)),
  hkSrc("pkk", mc(R`Trong mặt phẳng tọa độ Oxy, cho \(\vec u=(3;-1)\) và điểm \(A(1;4)\). Điểm B thỏa mãn \(\overrightarrow{AB}=\vec u\) có tọa độ là`,
    [R`\((4;3)\)`, R`\((-2;5)\)`, R`\((3;4)\)`, R`\((-4;-3)\)`],
    R`\(\overrightarrow{AB}=(x_B-1;y_B-4)=(3;-1)\Rightarrow B(4;3)\).`)),
  hkSrc("tphcm", mc(R`Cho tam giác đều ABC cạnh a. Tích vô hướng \(\overrightarrow{AB}\cdot\overrightarrow{BC}\) bằng`,
    [R`\(-\frac{a^2}{2}\)`, R`\(\frac{a^2}{2}\)`, R`\(a^2\)`, R`\(\frac{a^2\sqrt3}{2}\)`],
    R`Góc giữa \(\overrightarrow{AB}\) và \(\overrightarrow{BC}\) bằng \(180^\circ-\widehat{ABC}=120^\circ\). Do đó \(\overrightarrow{AB}\cdot\overrightarrow{BC}=a\cdot a\cdot\cos120^\circ=-\frac{a^2}{2}\).`)),
  hkSrc("pkk", mc(R`Chiều dài một cây cầu được ghi là \(l=175\pm0{,}5\) (m). Độ chính xác d của số đo trên là`,
    [R`0,5 m`, R`175 m`, R`175,5 m`, R`\(\frac{0{,}5}{175}\)`],
    R`Cách viết \(\overline{a}=a\pm d\) cho biết d là độ chính xác. Ở đây \(d=0{,}5\) m (còn \(\frac{0{,}5}{175}\) là cận trên của sai số tương đối).`)),
  hkSrc("tphcm", mc(R`Cho mẫu số liệu: 10; 20; 3; 1; 3; 4; 7; 4; 9. Khẳng định nào sau đây đúng?`,
    [R`Giá trị 20 là giá trị bất thường của mẫu.`, R`Khoảng biến thiên \(R=20\).`, R`Trung vị \(Q_2=3\).`, R`Khoảng tứ phân vị \(\Delta_Q=20\).`],
    R`Sắp xếp: 1; 3; 3; 4; 4; 7; 9; 10; 20. \(R=20-1=19\), \(Q_2=4\), \(Q_1=\frac{3+3}{2}=3\), \(Q_3=\frac{9+10}{2}=9{,}5\), \(\Delta_Q=6{,}5\). Ngưỡng trên \(Q_3+1{,}5\Delta_Q=19{,}25<20\) nên 20 là giá trị bất thường.`)),
],
tf: [
  hkSrc("tphcm", tf(R`Cho hệ bất phương trình \(\begin{cases}x-2y\le0\\ 5x-y\ge-4\\ x+2y\le5\end{cases}\) và biểu thức \(F=3x+5y\). Gọi A, B, C lần lượt là giao điểm của các cặp đường thẳng \(5x-y=-4\) và \(x+2y=5\); \(x-2y=0\) và \(x+2y=5\); \(x-2y=0\) và \(5x-y=-4\).`,
    [[R`Điểm \(M(1;2025)\) thuộc miền nghiệm của hệ.`, false],
     [R`Miền nghiệm của bất phương trình \(5x-y\ge-4\) là nửa mặt phẳng chứa gốc O, không kể bờ.`, false],
     [R`Miền nghiệm của hệ là miền tam giác ABC (kể cả các cạnh), với \(A\left(-\frac{3}{11};\frac{29}{11}\right)\), \(B\left(\frac52;\frac54\right)\), \(C\left(-\frac89;-\frac49\right)\).`, true],
     [R`Giá trị lớn nhất của F trên miền nghiệm của hệ bằng 13,75.`, true]],
    R`a) \(1+2\cdot2025>5\), vi phạm bất phương trình thứ ba. Sai.
b) Dấu "\(\ge\)" nên bờ \(5x-y=-4\) thuộc miền nghiệm. Sai.
c) Giải các hệ được \(A\left(-\frac3{11};\frac{29}{11}\right)\), \(B\left(\frac52;\frac54\right)\), \(C\left(-\frac89;-\frac49\right)\); miền nghiệm là tam giác ABC kể cả cạnh. Đúng.
d) \(F(A)=\frac{136}{11}\approx12{,}36\), \(F(B)=13{,}75\), \(F(C)=-\frac{44}{9}\). Giá trị lớn nhất 13,75 tại B. Đúng.`)),
  hkSrc("tphcm", tf(R`Cho tam giác ABC có \(AB=4\sqrt2\), \(AC=6\), \(\widehat{BAC}=45^\circ\). Gọi D là trung điểm của BC và E là điểm thỏa mãn \(\overrightarrow{AE}=k\overrightarrow{AC}\).`,
    [[R`\(\overrightarrow{AB}\cdot\overrightarrow{AC}=20\).`, false],
     [R`\(\overrightarrow{AD}=\frac12\overrightarrow{AB}+\frac12\overrightarrow{AC}\).`, true],
     [R`\(BC=3\sqrt5\).`, false],
     [R`\(AD\perp BE\) khi và chỉ khi \(k=\frac{14}{15}\).`, true]],
    R`a) \(\overrightarrow{AB}\cdot\overrightarrow{AC}=4\sqrt2\cdot6\cdot\frac{\sqrt2}{2}=24\). Sai.
b) D là trung điểm BC. Đúng.
c) \(BC^2=32+36-2\cdot24=20\Rightarrow BC=2\sqrt5\). Sai.
d) \(\overrightarrow{BE}=k\overrightarrow{AC}-\overrightarrow{AB}\). \(\overrightarrow{AD}\cdot\overrightarrow{BE}=\frac12(24k-32+36k-24)=\frac12(60k-56)=0\Leftrightarrow k=\frac{14}{15}\). Đúng.`)),
  hkSrc("pkk", tf(R`Cho tam giác đều ABC. Gọi D, E, F lần lượt là trung điểm của các cạnh AB, AC, BC.`,
    [[R`Hai vectơ \(\overrightarrow{DF}\) và \(\overrightarrow{AC}\) ngược hướng.`, false],
     [R`\(\overrightarrow{DA}+\overrightarrow{DF}=\overrightarrow{DE}\).`, true],
     [R`\(\overrightarrow{DF}=-\frac12\overrightarrow{AC}\).`, false],
     [R`\(\overrightarrow{DF}\cdot\overrightarrow{BE}=0\).`, true]],
    R`DF là đường trung bình của tam giác ABC nên \(\overrightarrow{DF}=\frac12\overrightarrow{AC}\): cùng hướng với \(\overrightarrow{AC}\). Do đó a) Sai, c) Sai.
b) \(\overrightarrow{DF}=\frac12\overrightarrow{AC}=\overrightarrow{AE}\) nên \(\overrightarrow{DA}+\overrightarrow{DF}=\overrightarrow{DA}+\overrightarrow{AE}=\overrightarrow{DE}\) (ADFE là hình bình hành). Đúng.
d) Tam giác đều nên trung tuyến BE vuông góc AC, mà DF song song AC, nên \(\overrightarrow{DF}\cdot\overrightarrow{BE}=0\). Đúng.`)),
  hkSrc("tphcm", tf(R`Tiền lương (triệu đồng/tháng) của 8 công nhân phân xưởng A là: 4; 5; 5; 47; 5; 6; 4; 4. Tiền lương của 9 công nhân phân xưởng B là: 2; 9; 9; 8; 10; 9; 9; 11; 9.`,
    [[R`Mẫu số liệu của phân xưởng A có hai mốt là 4 và 5.`, true],
     [R`Khoảng biến thiên của mẫu số liệu phân xưởng B bằng 11.`, false],
     [R`Lương trung bình của công nhân phân xưởng A là 10 triệu đồng.`, true],
     [R`Khoảng tứ phân vị của mẫu số liệu phân xưởng B bằng 1.`, true]],
    R`a) Giá trị 4 và 5 cùng xuất hiện 3 lần, nhiều nhất. Đúng.
b) \(R_B=11-2=9\). Sai.
c) \(\overline{x}_A=\frac{80}{8}=10\) (bị kéo lên bởi giá trị bất thường 47). Đúng.
d) Mẫu B sắp xếp: 2; 8; 9; 9; 9; 9; 9; 10; 11. \(Q_1=\frac{8+9}{2}=8{,}5\), \(Q_3=\frac{9+10}{2}=9{,}5\), \(\Delta_Q=1\). Đúng.`)),
],
sa: [
  hkSrc("mcu", num(R`Một bãi đậu xe ban đêm có diện tích đậu xe là 450 m² (không tính lối đi). Mỗi xe du lịch cần 3 m² và trả phí 40 nghìn đồng; mỗi xe tải cần 5 m² và trả phí 50 nghìn đồng. Nhân viên quản lí không thể phục vụ quá 120 xe một đêm. Doanh thu cao nhất một đêm của bãi xe là bao nhiêu nghìn đồng?`, 5250,
    R`Gọi x, y là số xe du lịch, xe tải: \(x,y\ge0\), \(3x+5y\le450\), \(x+y\le120\). Các đỉnh của miền nghiệm: \(O(0;0)\), \((120;0)\), \((75;45)\), \((0;90)\). Doanh thu \(F=40x+50y\) lần lượt bằng 0; 4800; 5250; 4500. Cao nhất 5250 nghìn đồng.`)),
  hkSrc("bc", num(R`Cho tam giác ABC có \(\widehat A=60^\circ\), \(\widehat B=45^\circ\) và \(AC=6\) cm. Tính độ dài cạnh AB (đơn vị: cm, làm tròn đến hàng phần mười).`, 8.2,
    R`\(\widehat C=75^\circ\). Định lí sin: \(AB=\frac{AC\sin C}{\sin B}=\frac{6\sin75^\circ}{\sin45^\circ}=3(\sqrt3+1)\approx8{,}2\) cm.`, .051)),
  hkSrc("bc", num(R`Một mảnh vườn hình tam giác MNP có \(MN=10\) m, \(NP=17\) m, \(MP=21\) m. Tính diện tích mảnh vườn (đơn vị: m²).`, 84,
    R`\(p=\frac{10+17+21}{2}=24\). Công thức Heron: \(S=\sqrt{24\cdot14\cdot7\cdot3}=\sqrt{7056}=84\) m².`)),
  hkSrc("pkk", num(R`Trong mặt phẳng tọa độ Oxy, cho tam giác ABC có \(A(-4;1)\), \(B(2;4)\), \(C(2;-2)\). Gọi \(H(x;y)\) là trực tâm tam giác ABC. Tính \(x+y\).`, 1.5,
    R`BC nằm trên đường thẳng \(x=2\) nên đường cao từ A là \(y=1\). \(\overrightarrow{BH}\perp\overrightarrow{AC}=(6;-3)\): \(6(x-2)-3(y-4)=0\). Với \(y=1\): \(6x-12+9=0\Rightarrow x=\frac12\). \(H\left(\frac12;1\right)\), \(x+y=1{,}5\).`)),
  hkSrc("pkk", num(R`Tính giá trị biểu thức \(B=\frac{2\sin^2 30^\circ}{1-2\cos^2 30^\circ}+4\sin60^\circ-\cot30^\circ\) (làm tròn đến hàng phần trăm).`, 0.73,
    R`\(\frac{2\cdot\frac14}{1-2\cdot\frac34}=\frac{1/2}{-1/2}=-1\); \(4\sin60^\circ=2\sqrt3\); \(\cot30^\circ=\sqrt3\). Vậy \(B=-1+2\sqrt3-\sqrt3=\sqrt3-1\approx0{,}73\).`, .0051)),
  hkSrc("nan", num(R`Hai lực \(\vec F_1,\vec F_2\) cùng tác động vào một vật tại điểm O, đều có cường độ 60 N và hợp với nhau một góc \(60^\circ\). Tính cường độ của lực tổng hợp (đơn vị: N, làm tròn đến hàng đơn vị).`, 104,
    R`\(|\vec F_1+\vec F_2|^2=60^2+60^2+2\cdot60\cdot60\cos60^\circ=10800\Rightarrow|\vec F_1+\vec F_2|=60\sqrt3\approx104\) N.`, .51, ), "chuyển từ câu trắc nghiệm sang trả lời ngắn"),
] },

/* ======================= ĐỀ ÔN THI HKI SỐ 4 ======================= */
{ id: "h4", kind: "hk", title: "Đề ôn thi HKI số 4",
from: "Trường THPT Lương Thế Vinh, THPT Trần Phú, THPT Kim Liên, THPT Việt Đức, THPT chuyên Hà Nội – Amsterdam, THPT Phùng Khắc Khoan (Hà Nội); THPT Nguyễn An Ninh, THPT Bình Chiểu (TP.HCM)",
mc: [
  hkSrc("nan", mc(R`Cho hai tập hợp \(A=\{1;2;3\}\) và \(B=\{1;3\}\). Khẳng định nào sau đây đúng?`,
    [R`\(B\subset A\)`, R`\(A\cap B=\varnothing\)`, R`\(A=B\)`, R`\(A\subset B\)`],
    R`Mọi phần tử của B (1 và 3) đều thuộc A nên \(B\subset A\). \(A\cap B=\{1;3\}\ne\varnothing\); \(2\in A\) nhưng \(2\notin B\).`)),
  hkSrc("pkk", mc(R`Cho hai tập hợp \(A=(-\infty;4]\) và \(B=[1;6)\). Tập hợp \(A\cup B\) là`,
    [R`\((-\infty;6)\)`, R`\([1;4]\)`, R`\([1;4)\)`, R`\((-\infty;1]\)`],
    R`Hợp gồm các số thuộc ít nhất một trong hai tập: \(x\le4\) hoặc \(1\le x<6\), tức là \(x<6\). Vậy \(A\cup B=(-\infty;6)\). (\([1;4]\) là \(A\cap B\).)`)),
  hkSrc("pkk", mc(R`Điểm nào sau đây thuộc miền nghiệm của hệ bất phương trình \(\begin{cases}y\ge0\\ x+y\le2\end{cases}\)?`,
    [R`\((-1;0)\)`, R`\((0;3)\)`, R`\((-1;4)\)`, R`\((1;3)\)`],
    R`\((-1;0)\): \(0\ge0\) và \(-1\le2\), thỏa mãn. Các điểm còn lại có \(x+y\) lần lượt bằng 3; 3; 4, đều lớn hơn 2.`)),
  hkSrc("bc", mc(R`Cho tam giác ABC. Khẳng định nào sau đây đúng?`,
    [R`\(BC^2=AB^2+AC^2-2\cdot AB\cdot AC\cdot\cos A\)`, R`\(BC^2=AB^2+AC^2+2\cdot AB\cdot AC\cdot\cos A\)`, R`\(BC^2=AB^2+AC^2-2\cdot AB\cdot AC\cdot\sin A\)`, R`\(BC=AB+AC-2\cdot AB\cdot AC\cdot\cos A\)`],
    R`Định lí côsin: bình phương một cạnh bằng tổng bình phương hai cạnh kia trừ hai lần tích hai cạnh đó nhân với côsin góc xen giữa.`)),
  hkSrc("tphn", mc(R`Cho tam giác ABC có \(AB=5\), \(AC=8\) và \(\widehat{BAC}=60^\circ\). Tích vô hướng \(\overrightarrow{AB}\cdot\overrightarrow{AC}\) bằng`,
    [R`20`, R`40`, R`\(20\sqrt3\)`, R`\(-20\)`],
    R`\(\overrightarrow{AB}\cdot\overrightarrow{AC}=AB\cdot AC\cdot\cos60^\circ=5\cdot8\cdot\frac12=20\).`)),
  hkSrc("tphn", mc(R`Cho vectơ \(\vec b\ne\vec0\) và \(\vec a=-3\vec b\). Khẳng định nào sau đây đúng?`,
    [R`\(\vec a\) và \(\vec b\) ngược hướng, \(|\vec a|=3|\vec b|\).`, R`\(\vec a\) và \(\vec b\) cùng hướng, \(|\vec a|=3|\vec b|\).`, R`\(\vec a\) và \(\vec b\) ngược hướng, \(|\vec b|=3|\vec a|\).`, R`\(\vec a\) và \(\vec b\) cùng hướng, \(|\vec b|=3|\vec a|\).`],
    R`\(\vec a=k\vec b\) với \(k=-3<0\) nên \(\vec a\) ngược hướng với \(\vec b\) và \(|\vec a|=|k|\cdot|\vec b|=3|\vec b|\).`)),
  hkSrc("tphn", mc(R`Cho hình thoi ABCD cạnh a có \(\widehat{BAD}=60^\circ\). Độ dài vectơ \(\overrightarrow{BD}\) bằng`,
    [R`\(a\)`, R`\(a\sqrt3\)`, R`\(a\sqrt2\)`, R`\(2a\)`],
    R`Tam giác ABD cân tại A có góc \(60^\circ\) nên là tam giác đều, \(BD=a\). (\(a\sqrt3\) là độ dài đường chéo AC.)`)),
  hkSrc("ltv", mc(R`Cho tam giác ABC có trọng tâm G. Đẳng thức nào sau đây đúng?`,
    [R`\(\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=\vec0\)`, R`\(\overrightarrow{GA}+\overrightarrow{GB}=\overrightarrow{GC}\)`, R`\(\overrightarrow{AG}+\overrightarrow{BG}=\overrightarrow{CG}\)`, R`\(\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=3\overrightarrow{AG}\)`],
    R`Tính chất trọng tâm: \(\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=\vec0\). Từ đó \(\overrightarrow{GA}+\overrightarrow{GB}=-\overrightarrow{GC}=\overrightarrow{CG}\), nên hai đẳng thức B, C đều sai.`)),
  hkSrc("ltv", mc(R`Trong mặt phẳng tọa độ Oxy, cho hình bình hành ABCD có \(B(1;3)\) và \(D(-3;5)\). Tâm của hình bình hành có tọa độ là`,
    [R`\((-1;4)\)`, R`\((-2;8)\)`, R`\((2;-1)\)`, R`\((4;-2)\)`],
    R`Tâm hình bình hành là trung điểm của đường chéo BD: \(\left(\frac{1-3}{2};\frac{3+5}{2}\right)=(-1;4)\).`)),
  hkSrc("ltv", mc(R`Cho hai vectơ \(\vec u,\vec v\) có \(|\vec u|=3\), \(|\vec v|=4\) và góc giữa chúng bằng \(30^\circ\). Tích vô hướng \(\vec u\cdot\vec v\) bằng`,
    [R`\(6\sqrt3\)`, R`6`, R`12`, R`\(-6\sqrt3\)`],
    R`\(\vec u\cdot\vec v=|\vec u|\cdot|\vec v|\cdot\cos30^\circ=3\cdot4\cdot\frac{\sqrt3}{2}=6\sqrt3\).`)),
  hkSrc("nan", mc(R`Cho số gần đúng \(a=213\,516\) với độ chính xác \(d=2000\). Số quy tròn của a là`,
    [R`210 000`, R`214 000`, R`213 516`, R`200 000`],
    R`\(d=2000\) nhỏ hơn 1 đơn vị hàng chục nghìn (10 000) nhưng không nhỏ hơn 1 đơn vị hàng nghìn, nên quy tròn a đến hàng chục nghìn: \(210\,000\).`)),
  hkSrc("bc", mc(R`Thống kê cỡ giày của học sinh một lớp: cỡ 38 có 6 bạn, cỡ 39 có 8 bạn, cỡ 40 có 10 bạn, cỡ 41 có 6 bạn, cỡ 42 có 7 bạn. Cỡ mẫu (số học sinh được thống kê) là`,
    [R`37`, R`35`, R`36`, R`38`],
    R`Cỡ mẫu bằng tổng các tần số: \(6+8+10+6+7=37\).`)),
],
tf: [
  hkSrc("kl", tf(R`Cho các tập hợp \(A=[-3;5)\), \(B=[m;m+4]\) (m là tham số) và \(C=(-\infty;1)\).`,
    [[R`\(A\cap B=\varnothing\) khi và chỉ khi \(m\ge a\) hoặc \(m<b\); khi đó \(a+b=8\).`, false],
     [R`\(\mathbb R\setminus A=(-\infty;-3)\).`, false],
     [R`Với \(m=2\) thì \(A\cup B=[-3;6]\).`, true],
     [R`\(A\setminus C=(1;5)\).`, false]],
    R`a) \(A\cap B=\varnothing\Leftrightarrow m+4<-3\) hoặc \(m\ge5\Leftrightarrow m<-7\) hoặc \(m\ge5\). Vậy \(a=5\), \(b=-7\), \(a+b=-2\). Sai.
b) \(\mathbb R\setminus A=(-\infty;-3)\cup[5;+\infty)\). Sai.
c) \(m=2\): \(B=[2;6]\), \(A\cup B=[-3;6]\). Đúng.
d) \(A\setminus C\) gồm \(x\in[-3;5)\) và \(x\ge1\): \(A\setminus C=[1;5)\). Sai.`)),
  hkSrc("vd", tf(R`Cho tam giác ABC có \(AB=3\), \(AC=4\), \(\widehat{BAC}=60^\circ\). Gọi D là trung điểm của BC và E là điểm thỏa mãn \(\overrightarrow{AE}=k\overrightarrow{AC}\).`,
    [[R`\(\overrightarrow{AB}\cdot\overrightarrow{AC}=6\).`, true],
     [R`\(|\overrightarrow{BA}-\overrightarrow{BC}|=4\).`, true],
     [R`\(\overrightarrow{AD}=\frac12\overrightarrow{AB}-\frac12\overrightarrow{AC}\).`, false],
     [R`\(AD\perp BE\) khi và chỉ khi \(k=\frac{15}{22}\).`, true]],
    R`a) \(3\cdot4\cdot\cos60^\circ=6\). Đúng.
b) \(\overrightarrow{BA}-\overrightarrow{BC}=\overrightarrow{CA}\), \(|\overrightarrow{CA}|=4\). Đúng.
c) \(\overrightarrow{AD}=\frac12\overrightarrow{AB}+\frac12\overrightarrow{AC}\). Sai.
d) \(\overrightarrow{BE}=k\overrightarrow{AC}-\overrightarrow{AB}\). \(\overrightarrow{AD}\cdot\overrightarrow{BE}=\frac12(6k-9+16k-6)=\frac12(22k-15)=0\Leftrightarrow k=\frac{15}{22}\). Đúng.`)),
  hkSrc("ams", tf(R`Trong mặt phẳng tọa độ Oxy, cho ba điểm \(A(4;1)\), \(B(2;-3)\), \(C(8;9)\).`,
    [[R`Tọa độ của vectơ \(3\overrightarrow{AB}\) là \((6;12)\).`, false],
     [R`Vectơ \(\overrightarrow{BA}\) cùng hướng với vectơ \(\overrightarrow{BC}\).`, true],
     [R`\(\overrightarrow{AC}\cdot\overrightarrow{CB}=120\).`, false],
     [R`Điểm D thỏa mãn \(30\overrightarrow{OD}+19\overrightarrow{DB}-3\overrightarrow{DC}=\vec0\). Khi đó góc giữa hai vectơ \(\overrightarrow{AB}\) và \(\overrightarrow{BD}\) bằng \(45^\circ\).`, false]],
    R`a) \(\overrightarrow{AB}=(-2;-4)\), \(3\overrightarrow{AB}=(-6;-12)\). Sai.
b) \(\overrightarrow{BA}=(2;4)\), \(\overrightarrow{BC}=(6;12)=3\overrightarrow{BA}\). Đúng.
c) \(\overrightarrow{AC}=(4;8)\), \(\overrightarrow{CB}=(-6;-12)\): tích vô hướng \(-24-96=-120\). Sai.
d) \(30\overrightarrow{OD}+19(\overrightarrow{OB}-\overrightarrow{OD})-3(\overrightarrow{OC}-\overrightarrow{OD})=\vec0\Rightarrow14\overrightarrow{OD}=-19\overrightarrow{OB}+3\overrightarrow{OC}=(-14;84)\Rightarrow D(-1;6)\). \(\overrightarrow{BD}=(-3;9)\), \(\cos(\overrightarrow{AB},\overrightarrow{BD})=\frac{6-36}{\sqrt{20}\cdot\sqrt{90}}=-\frac{\sqrt2}{2}\): góc bằng \(135^\circ\). Sai.`)),
  hkSrc("bc", tf(R`Tiền thưởng Tết (triệu đồng) của 13 nhân viên một công ty là: 10; 10; 11; 12; 12; 13; 14,5; 15; 18; 20; 20; 21; 28.`,
    [[R`Số trung bình của mẫu số liệu xấp xỉ 17,5.`, false],
     [R`Trung vị của mẫu số liệu bằng 11,5.`, false],
     [R`Khoảng tứ phân vị của mẫu số liệu bằng 8,5.`, true],
     [R`Độ lệch chuẩn của mẫu số liệu xấp xỉ 5,15.`, true]],
    R`a) Tổng 204,5, \(\overline{x}=\frac{204{,}5}{13}\approx15{,}73\). Sai.
b) 13 giá trị, trung vị là giá trị thứ 7: 14,5. Sai.
c) Nửa dưới 10; 10; 11; 12; 12; 13 có \(Q_1=11{,}5\); nửa trên 15; 18; 20; 20; 21; 28 có \(Q_3=20\); \(\Delta_Q=8{,}5\). Đúng.
d) \(s^2=\frac{1}{13}\sum(x_i-\overline{x})^2\approx26{,}56\), \(s\approx5{,}15\). Đúng.`)),
],
sa: [
  hkSrc("ltv", num(R`Một lực \(\vec F\) có cường độ 50 N, có hướng hợp với phương nằm ngang một góc \(30^\circ\). Phân tích \(\vec F\) thành hai lực thành phần theo phương nằm ngang và phương thẳng đứng. Cường độ lực thành phần theo phương nằm ngang bằng \(a\sqrt b\) N (a, b là số nguyên dương, b là số nguyên tố). Tính \(a+b\).`, 28,
    R`Thành phần nằm ngang có cường độ \(50\cos30^\circ=25\sqrt3\) N. Vậy \(a=25\), \(b=3\), \(a+b=28\).`)),
  hkSrc("tphn", num(R`Hai lực \(\vec F_1,\vec F_2\) cùng tác dụng lên một vật, đều có cường độ 100 N và hợp với nhau một góc \(60^\circ\). Cần tác dụng thêm một lực \(\vec F_3\) có cường độ bao nhiêu niutơn để vật đứng yên (làm tròn đến hàng đơn vị)?`, 173,
    R`Vật đứng yên khi \(\vec F_3=-(\vec F_1+\vec F_2)\). \(|\vec F_1+\vec F_2|=2\cdot100\cos30^\circ=100\sqrt3\approx173\) N.`, .51)),
  hkSrc("tphn", num(R`Cho hình chữ nhật ABCD có \(AB=3\), \(AD=4\). Điểm M thỏa mãn \(\overrightarrow{AM}=k\overrightarrow{AB}\). Tìm k để \(AC\perp DM\) (làm tròn đến hàng phần trăm).`, 1.78,
    R`\(\overrightarrow{AC}=\overrightarrow{AB}+\overrightarrow{AD}\), \(\overrightarrow{DM}=\overrightarrow{AM}-\overrightarrow{AD}=k\overrightarrow{AB}-\overrightarrow{AD}\). Vì \(\overrightarrow{AB}\cdot\overrightarrow{AD}=0\): \(\overrightarrow{AC}\cdot\overrightarrow{DM}=9k-16=0\Leftrightarrow k=\frac{16}{9}\approx1{,}78\).`, .0051)),
  hkSrc("kl", num(R`Một xưởng mỗi ngày sản xuất x cái bàn và y cái ghế; mỗi cái bàn lãi 2,5 triệu đồng, mỗi cái ghế lãi 1,8 triệu đồng. Làm một cái bàn cần 3 giờ máy cắt và 2 giờ máy đánh bóng; làm một cái ghế cần 1 giờ máy cắt và 2 giờ máy đánh bóng. Mỗi ngày máy cắt chạy không quá 6 giờ, máy đánh bóng chạy không quá 8 giờ. Tiền lãi lớn nhất xưởng thu được mỗi ngày là bao nhiêu triệu đồng?`, 7.9,
    R`Điều kiện: \(x,y\ge0\), \(3x+y\le6\), \(2x+2y\le8\). Miền nghiệm là tứ giác với các đỉnh \(O(0;0)\), \((2;0)\), \((1;3)\), \((0;4)\). Lãi \(F=2{,}5x+1{,}8y\) lần lượt bằng 0; 5; 7,9; 7,2. Lãi lớn nhất 7,9 triệu đồng (1 bàn, 3 ghế).`, .001, ), "chuyển từ câu tự luận sang trả lời ngắn"),
  hkSrc("ams", num(R`Cho số gần đúng \(a=30\,041\,975\) với độ chính xác \(d=1945\). Số quy tròn của a có dạng \(\overline{30mnpq00}\) (m, n, p, q là các chữ số). Tính \(m+n+p+q\).`, 4,
    R`\(d=1945\) nhỏ hơn 1 đơn vị hàng chục nghìn (10 000) nhưng không nhỏ hơn 1 đơn vị hàng nghìn, nên quy tròn a đến hàng chục nghìn: \(30\,040\,000\). Vậy \(m=0,\ n=4,\ p=0,\ q=0\) và \(m+n+p+q=4\).`)),
  hkSrc("ams", num(R`Trong mặt phẳng tọa độ Oxy, cho hình bình hành ABCD có \(A(3;0)\), \(C(5;8)\). Gọi M là trung điểm của BC; đường thẳng BD cắt AM tại \(N(3;2)\). Biết \(D(a;b)\), tính \(a-b\).`, -3,
    R`BD đi qua trung điểm của AC nên BD chứa trung tuyến từ B của tam giác ABC; AM cũng là trung tuyến. Vậy N là trọng tâm tam giác ABC: \(B=3N-A-C=(9-3-5;6-0-8)=(1;-2)\). ABCD là hình bình hành: \(D=A+C-B=(7;10)\). \(a-b=-3\).`)),
] },
];
EXAMS_HK.forEach(ex => { ["mc", "tf", "sa"].forEach(p => { if (ex[p].length !== { mc: 12, tf: 4, sa: 6 }[p]) throw new Error("Sai ma trận " + ex.id + " " + p); }); ex.tl = []; });
/* Phiếu điểm 10 riêng cho bộ đề HKI (S.tickets.hk1): đạt từ EXAM_FMT.hk.pass/10 ở cả 4 đề. */
const EXAM_HK = {
  id: "hk1", no: 12, short: "Văn Miếu · HKI", place: "Văn Miếu – Quốc Tử Giám", topic: "Ôn thi học kì I", icon: "lm-vanmieu",
  food: { name: "Bánh chưng", icon: "fd-chung", line: "Bánh chưng gói lá dong, nhân đậu xanh thịt mỡ, vuông vức như bài thi trọn điểm, quà mừng vượt qua kì thi cuối học kì I.", exam: true, hk: true },
};
