// any tắt kiểm tra kiểu
let a: any = '12345';

const Aresult: number = a;
console.log(typeof (Aresult)); // Kết quả khi chạy (Runtime): "string"

// unknown nhận mọi giá trị nhưng bắt buộc thu hẹp kiểu trước khi dùng
let b: unknown = 'NgTrQuMinh';
let Bresult: string = '';

// b.toUpperCase();              // Lỗi biên dịch
// const Bresult: string = b;   

if (typeof b === 'string') {
    Bresult = b.toUpperCase(); // Gán lại giá trị bên trong if
}
console.log(Bresult); // 'NGTRQUMINH'