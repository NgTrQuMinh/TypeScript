// Định nghĩa các giá trị hợp lệ bằng Union Type (|)
type Gender = 'Female' | 'Male';

// Đóng gói thành object type
type UserSex = {
    sex: Gender[]; // 'Female' | 'Male'
}

type BaseUser = {
    id: number;
    name: string;
};

type LoginUser = {
    email: string;
    password: string;
}

// Kết nối bằng Intersection Type (&)
type User = BaseUser & UserSex & LoginUser;

const user_01: User = {
    id: 1,
    name: 'Minh',
    sex: ["Female"],
    email: 'ntqm@gmail.com',
    password: '1234566789'
};

console.log(user_01);