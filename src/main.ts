// String + Number + Boolean
const userName: string = 'NgTrQuMinh';
const age: number = 19;
const isHandsome: boolean = true;
console.log(`UserName: ${userName} - Age: ${age} - isHandsome: ${isHandsome}`); // UserName: NgTrQuMinh - Age: 19 - isHandsome: true

// string
const sum: string = `Tổng: ${1 + 2}`; // Template literal: nội suy, viết nhiều dòng
const s = "  TypeScript  ".trim();  // "TypeScript"
s.length;                           // 10
s.toUpperCase();                    // "TYPESCRIPT"
s.includes("Script");               // true
s.startsWith("Type");               // true
s.indexOf("S");                     // 4, không thấy trả -1
s.slice(0, 4);                      // "Type"
s.slice(-6);                        // "Script"
s.at(-1);                           // "t", kiểu string | undefined
s.replace("Type", "Java");          // "JavaScript"
"a-b-c".replaceAll("-", "_");       // "a_b_c"
"a,b,c".split(",");                 // ["a", "b", "c"]
"7".padStart(3, "0");               // "007"
"á".localeCompare("b", "vi");       // Số âm: "á" đứng trước "b"

// number
const int: number = 42;
const float: number = 3.14;
const hex: number = 0xff;           // 255
const bin: number = 0b1010;         // 10
const big: number = 1_000_000;      // Dấu _ cho dễ đọc

0.1 + 0.2 === 0.3;                  // false, do số thực dấu phẩy động
Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON; // true

Number("12px");                     // NaN
Number("");                         // 0, cần cẩn thận
Number.parseInt("12px", 10);        // 12
Number.parseFloat("3.5kg");         // 3.5

Number.isNaN(NaN);                  // true, NaN === NaN lại là false
Number.isInteger(5.0);              // true
Number.isFinite(1 / 0);             // false

(3.14159).toFixed(2);               // "3.14", kết quả là string
(1234567.8).toLocaleString("vi-VN"); // "1.234.567,8"

Math.round(2.5);                    // 3
Math.floor(-1.5);                   // -2
Math.trunc(-1.5);                   // -1
Math.max(1, 9, 3);                  // 9

Number.MAX_SAFE_INTEGER;            // 9007199254740991
const huge: bigint = 9007199254740993n; // Lớn hơn thì dùng bigint

// boolean
const isActive: boolean = true;
const isAdult = 20 >= 18;           // Suy luận boolean

// Đổi "Học TS cơ bản" thành "học-ts-cơ-bản".
const title: string = "Học TS cơ bản";
const slugify: string = title.trim().toLowerCase().replaceAll(" ", "-");
console.log(slugify);

// 2. Chuyển chuỗi số hợp lệ sang number, ngược lại trả về null
const raw: string = "-150";
const price: number | null = raw.trim() && !Number.isNaN(Number(raw)) ? Number(raw) : null;

console.log(price); // 150000

