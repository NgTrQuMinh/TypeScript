// Cú pháp
let id: number | string;
// id = 101;           // true
// id = 'USER_01';     // true
// id = true;             //  Lỗi biên dịch: boolean không thuộc kiểu 'string | number'

// Thu hẹp kiểu
const userId = 'user_01';

function formatId(id: number | string): string {
    if (typeof id === 'string') {
        return id.toUpperCase();
    }
    return id.toString();
}
console.log(formatId(userId)); // "USER_01"

// Các ứng dụng phổ biến
type Status = "pending" | "success" | "error";
let currentStatus: Status = "pending";
console.log(currentStatus); // "USER_01"