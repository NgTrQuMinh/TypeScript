interface User {
    readonly id: number; // Chỉ đọc
    name: string;
    age: number | string;
    address?: string; // Optional
    sayHi(): string;
}

const user_01: User = {
    id: 1,
    name: 'Minh',
    age: 18,
    address: 'Hanoi',
    sayHi() {
        return `Xin chào, tôi là ${this.name}`;
    },
};

console.log(user_01)
user_01.sayHi(); // Kết quả: Xin chào, tôi là, Minh.

// Kế thừa (extends)
interface Person {
    name: string;
}

interface Job extends Person {
    role: string;
}

const dev01: Job = {
    name: 'Minh',
    role: 'Fresher'
};
console.log(dev01); // { name: 'Minh', role: 'Fresher' }

// Triển khai (implements)
class Developer implements Job {
    name: string;
    role: string;
    constructor(name: string, role: string) {
        this.name = name;
        this.role = role;
    }
}
const dev02 = new Developer('Minh', 'Junior');
console.log(dev02); // { name: 'Minh', role: 'Junior' }

// Interface (extends) <-----> Type (&)

