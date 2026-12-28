/**1. Tạo hai đối tượng học viên (student1, student2)
Mỗi học viên cần có các thông tin sau:
• id: số nguyên (number)
• name: chuỗi (string)
• email: chuỗi (string)
• isPremium: true nếu học viên đăng ký gói cao cấp, false nếu thường
• contact: có thể là email (string) hoặc số điện thoại (number) → dùng union type
2. Tạo một đối tượng khóa học (course) có thông tin:
• courseId: số nguyên (number)
• title: tên khóa học (string)
• price: giá gốc (number)
• students: danh sách học viên đã đăng ký → mảng object chứa học viên
3. Viết hàm registerStudentToCourse(student, course)
Chức năng: Thêm học viên vào danh sách của khóa học.
4. Viết hàm printCourseInfo(course)
Chức năng:
• In ra tên khóa học và số học viên đã đăng ký.
• Nếu chưa có học viên → in "Chưa có học viên nào."
• Nếu có học viên → liệt kê tên từng học viên.
//hàm main
Thực hiện yêu cầu 1 và yêu cầu 2. Sau đấy thực thi 2 function registerStudentToCourse và printCourseInfo để in ra thông tin.
*/

interface Student {
    readonly id: number;
    name: string;
    email: string;
    isPremium: boolean;
    contact: string | number;
}

interface Course {
    courseId: number;
    title: string;
    price: number;
    students: Student[];
}

function registerStudentToCourse(student: Student, course: Course): void {
    course.students.push(student);
}

function printCourseInfo(course: Course): void {
    console.log(`Title: ${course.title} - Count Student: ${course.students.length}`);
    if (course.students.length === 0) {
        console.log("Chưa có học viên nào.");
    } else {
        course.students.forEach(item => {
            console.log(item.name);
        });
    }
}

const student01: Student = {
    id: 1,
    name: 'Ng Tr Quang Minh',
    email: 'ntqminh@gmail.com',
    isPremium: true,
    contact: '0904020086'
};

const student02: Student = {
    id: 2,
    name: 'Ng Minh Nhật',
    email: 'nmnhat@gmail.com',
    isPremium: true,
    contact: 123456789
};

const student03: Student = {
    id: 3,
    name: 'Ng Văn Quân',
    email: 'nvquan@gmail.com',
    isPremium: true,
    contact: '0522152112'
};


const course01: Course = {
    courseId: 1,
    title: 'Lập trình TypeScript',
    price: 120000,
    students: []
};


registerStudentToCourse(student01, course01);
registerStudentToCourse(student02, course01);
registerStudentToCourse(student03, course01);

console.log(course01)
printCourseInfo(course01);
