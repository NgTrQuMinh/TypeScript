// =========================================================================
// INLINE OBJECT
// =========================================================================
const user: {
    userName: string | number; // Kiểu hợp (nhận chuỗi hoặc số)
    age: number;
    address: string;
    isHandsome: boolean;
} = { userName: 'NgTrQuMinh', age: 19, address: 'HaTay', isHandsome: true };

// Phải lặp lại định nghĩa kiểu ở tham số hàm
const printUser = (u: {
    userName: string | number;
    age: number;
    address: string;
    isHandsome: boolean;
}) => {
    console.log(`UserName: ${u.userName} - Age: ${u.age} - Address: ${u.address} - isHandsome: ${u.isHandsome}`);
};
printUser(user);


// =========================================================================
// TYPE ALIAS (Dùng 'type' để tái sử dụng & mở rộng bằng dấu '&')
// =========================================================================
type Product = {
    readonly id: number;        // Chỉ đọc, cấm sửa đổi
    name: string;
    note?: string;              // Tùy chọn (có thể bỏ qua)
    tags: string[];             // Mảng chuỗi
    seller: { name: string };   // Object lồng nhau
    getLabel(): string;         // Phương thức
};

const keyboard: Product = {
    id: 101,
    name: "Bàn phím cơ",
    tags: ["điện tử", "văn phòng"],
    seller: { name: "TechStore VN" },
    getLabel() {
        return `${this.name} - Bán bởi ${this.seller.name}`;
    }
};

// Mở rộng kiểu Product bằng toán tử giao '&'
type WarrantyProduct = Product & {
    warrantyMonths: number;
};

const laptop: WarrantyProduct = {
    id: 102,
    name: "HP victus 15",
    tags: ["máy tính", "văn phòng"],
    warrantyMonths: 6,
    seller: { name: "TechStore VN" },
    getLabel() {
        return `${this.name} - Bán bởi ${this.seller.name}`;
    }
};

// Hàm nhận cả 2 kiểu bằng dấu '|' và phân loại bằng toán tử 'in'
function printfProduct(product: Product | WarrantyProduct) {
    if ("warrantyMonths" in product) {
        console.log(`ID: ${product.id} - ${product.getLabel()} (BH: ${product.warrantyMonths} tháng)`);
    } else {
        console.log(`ID: ${product.id} - ${product.getLabel()}`);
    }
}

printfProduct(keyboard);
printfProduct(laptop);


// =========================================================================
// PHẦN 3: INTERFACE (Không dùng dấu '=', kế thừa trực tiếp bằng 'extends')
// =========================================================================
interface Person {
    readonly id: string;
    fullName: string;
    email?: string;
}

// Kế thừa từ Person sang Student
interface Student extends Person {
    enrolledCourses: string[];
    getProfile(): string;
}

const studentA: Student = {
    id: "SV001",
    fullName: "Trần Minh Khoa",
    enrolledCourses: ["TypeScript Cơ Bản", "Node.js Backend"],
    getProfile() {
        return `${this.fullName} (${this.id}) - Đã đăng ký ${this.enrolledCourses.length} khóa`;
    }
};

// Kế thừa từ Person sang Instructor
interface Instructor extends Person {
    specialty: string;
    experienceYears: number;
    getProfile(): string;
}

const teacherB: Instructor = {
    id: "GV099",
    fullName: "Lê Hoàng Nam",
    email: "nam.le@academy.vn",
    specialty: "Fullstack Web",
    experienceYears: 5,
    getProfile() {
        return `GV. ${this.fullName} - Chuyên môn: ${this.specialty} (${this.experienceYears} năm KN)`;
    }
};

// Hàm xử lý chung cho các object cùng kế thừa từ Person
function showMemberInfo(member: Student | Instructor) {
    console.log(member.getProfile());

    if ("experienceYears" in member) {
        console.log(`-> Trạng thái: Giảng viên chính thức`);
    } else {
        console.log(`-> Danh sách môn: ${member.enrolledCourses.join(", ")}`);
    }
}

showMemberInfo(studentA);
showMemberInfo(teacherB);
