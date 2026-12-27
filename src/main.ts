// Yêu cầu tsconfig: "target": "ES2015" trở lên, "lib": ["ES2023", "DOM"]

// Khai báo mảng cơ bản (cú pháp ngoặc vuông, dùng cho đa số trường hợp)
const nums: number[] = [1, 2, 3];                   // Mảng 1 chiều
const matrix: number[][] = [[1, 2], [3, 4]];        // Mảng 2 chiều
const mixed: (string | number)[] = [1, "a"];        // Mảng union (nhiều kiểu)
const empty: string[] = [];                         // Mảng rỗng nên ghi rõ kiểu
const zeros = Array.from({ length: 3 }, () => 0);   // [0, 0, 0]

// Cú pháp Generic Array<T> (tương đương T[], dễ đọc khi kiểu bên trong phức tạp)
const mixedList: Array<string | number | boolean> = ["An", 25, true];

// Mảng chỉ đọc (readonly): chỉ xem và tạo mảng mới, không sửa mảng gốc
// Lưu ý: chỉ chặn lúc biên dịch, không đóng băng mảng khi chạy
const daysOfWeek: readonly string[] = ["Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7", "Chủ nhật"];
console.log(daysOfWeek.includes("Thứ 7"));          // true
// daysOfWeek.push("Thứ 9");                        // Lỗi biên dịch: readonly không có push

// Duyệt mảng (lấy cả index và giá trị)
const list = ["a", "b", "c"];
for (const [i, value] of list.entries()) {
    console.log(i, value);                          // 0 a, 1 b, 2 c
}

// Phương thức THAY ĐỔI mảng gốc (mutate)
const a = [1, 2, 3];
a.push(4);                          // Thêm vào cuối          -> [1, 2, 3, 4]
a.pop();                            // Xóa phần tử cuối       -> [1, 2, 3]
a.unshift(0);                       // Thêm vào đầu           -> [0, 1, 2, 3]
a.shift();                          // Xóa phần tử đầu        -> [1, 2, 3]
a.splice(1, 1);                     // Xóa 1 phần tử ở index 1 -> [1, 3]
a.sort((x, y) => x - y);            // Tăng dần (không có hàm so sánh sẽ sắp theo chuỗi) -> [1, 3]
a.reverse();                        // Đảo ngược tại chỗ      -> [3, 1]

// Phương thức KHÔNG ĐỔI mảng gốc (immutable, trả về mảng/giá trị mới)
const b = [1, 2, 3, 4];
b.map((n) => n * 2);                // [2, 4, 6, 8] (biến đổi từng phần tử)
b.filter((n) => n % 2 === 0);       // [2, 4] (lọc theo điều kiện)
b.reduce((sum, n) => sum + n, 0);   // 10 (cộng dồn, giá trị khởi tạo là 0)

b.find((n) => n > 2);               // 3, kiểu number | undefined (phần tử ĐẦU TIÊN thỏa mãn)
b.findIndex((n) => n > 2);          // 2 (vị trí ĐẦU TIÊN thỏa mãn, không thấy trả -1)

b.some((n) => n > 3);               // true (có ÍT NHẤT 1 phần tử thỏa mãn)
b.every((n) => n > 0);              // true (TẤT CẢ phần tử thỏa mãn)
b.includes(2);                      // true (có chứa giá trị cụ thể)

b.slice(1, 3);                      // [2, 3] (cắt từ start đến trước end)
b.join("");                         // "1234" (nối thành chuỗi)
b.flatMap((n) => [n, n]);           // [1, 1, 2, 2, 3, 3, 4, 4] (map rồi làm phẳng 1 cấp)

// Nhóm ES2023 (Node.js 20+)
b.toSorted((x, y) => y - x);        // [4, 3, 2, 1] (sắp xếp ra mảng mới)
b.toReversed();                     // [4, 3, 2, 1] (đảo ngược ra mảng mới)
b.toSpliced(1, 2);                  // [1, 4] (xóa 2 phần tử từ index 1, ra mảng mới)

// GHI NHỚ:
// - sort, reverse, splice       : sửa mảng gốc
// - toSorted, toReversed, toSpliced : trả về mảng mới