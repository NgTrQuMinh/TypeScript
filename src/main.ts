// Cú pháp
function sum(a: number, b: number) {                        // Parameter type
    return a + b;
}

const sub = function (a: number, b: number): number {       // Return type
    return a - b;
};

const mul = (a: number, b: number): number => a * b;        // Arrow function
const makeUser = (name: string) => ({ name });              // Trả object phải bọc ()

// Tham số
function greet(name: string, title?: string) {      // String - string | undefined (không nhận null)
    return title ? `${title} ${name}` : name;
}

function defaults(size = 10) { }
// defaults();            // Hợp lệ -> size = 10
// defaults(undefined);   // Hợp lệ -> size = 10 (lấy giá trị mặc định)
// defaults(20);          // Hợp lệ -> size = 20
// defaults("20");        // Lỗi TypeScript! Vì "20" là string, không phải number

function rest(...nums: number[]) {
    return nums.reduce((a, b) => a + b, 0);
}
// rest();                 // Kết quả: 0 (nums là mảng rỗng [])
// rest(5);                // Kết quả: 5 (nums là)
// rest(1, 2, 3, 4);       // Kết quả: 10 (nums là)
// rest(1, 2, "3");        // Lỗi TypeScript! Vì "3" không phải là number


// Kiểu của hàm và callback
type Operation = (a: number, b: number) => number;
const total: Operation = (a, b) => {  // Không cần viết (a: number, b: number) nữa
    return a + b;
}

function run(op: Operation) {
    return op(10, 2);
}
console.log(run(total));  // Kết quả: 12 (vì run tự gọi total(10, 2))

// Destructuring object
type Options = { retry?: number; timeout?: number };
function request({ retry = 3, timeout = 5000 }: Options = {}) {
    return { retry, timeout };
}

// Các kiểu trả về đặc biệt
function log(msg: string): void { console.log(msg); }              // Không trả về gì
function fail(msg: string): never { throw new Error(msg); }         // Luôn ném lỗi / không bao giờ chạy xong
async function getName(): Promise<string> { return "Minh"; }        // Hàm bất đồng bộ (async)