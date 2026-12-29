// 1. LITERAL TYPES 
type TRole = "USER" | "ADMIN" | "SUPERADMIN";

const admin: TRole = "ADMIN";


// 2. ENUM LITERAL TYPES 

enum ERole {
    USER = 'USER',
    ADMIN = 'ADMIN',
}

type ADMIN = {
    id: number;
    name: ERole.ADMIN; // 👈 Ép buộc thuộc tính này CHỈ nhận duy nhất ERole.ADMIN
};

const myAdmin: ADMIN = {
    id: 1,
    name: ERole.ADMIN  // ✅ Hợp lệ
};

// 3. ỨNG DỤNG THỰC TẾ
// Kết hợp Enum Literal Types để chia cấu trúc dữ liệu khác nhau theo từng Role.
type UserAccount = {
    id: number;
    role: ERole.USER;
    purchasedItems: string[]; // Thuộc tính riêng của USER
};

type AdminAccount = {
    id: number;
    role: ERole.ADMIN;
    permissions: string[];    // Thuộc tính riêng của ADMIN
};

type Account = UserAccount | AdminAccount;

function handleAccount(acc: Account) {
    if (acc.role === ERole.ADMIN) {
        console.log("Role:", acc.role);
        console.log("Quyền hạn:", acc.permissions);
    } else {
        console.log("Role:", acc.role);
        console.log("Đơn hàng:", acc.purchasedItems);
    }
}

const AdminAccount01: AdminAccount = {
    id: 1,
    role: ERole.ADMIN,
    permissions: ['Hello, World!', 'Xin Chào Thế Giới!']
};
handleAccount(AdminAccount01);