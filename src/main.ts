// 1. Tuple -> số lượng phần tử cố định
let user: [string, number] = ["Alice", 30];
// wrong1 = ["Alice", 30, true]; // ❌ Error: too many elements


// 2. Labeled Tuple
type BirthDay = [day: number, month: number, year: number];
const myBirthDay: BirthDay = [21, 9, 2007]; // ✅ Hợp lệ
// const wrong2: BirthDay = [15, "Tám", 2000]; // ❌ Lỗi: Tháng phải là số (number), không được nhập chữ


// 3. ?
type HttpResponse = [status: number, message: string, data?: unknown];

const ok: HttpResponse = [200, "OK"];
const withData: HttpResponse = [200, "OK", { id: 1 }];


// 4. Readonly
const point: readonly [number01: number, number02: number] = [10, 20];
// point[0] = 5;   // ❌ Error: cannot assign to '0'
// point.push(30); // ❌ Error: Property 'push' does not exist


// 5. Destructuring
function getUser(): [string, number] {
    return ["Bob", 28];
}
const [name, age] = getUser(); // name: string, age: number