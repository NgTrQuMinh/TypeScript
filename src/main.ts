// Type Assertion -> Ép kiểu AS
const userInput = document.querySelector('#user') as HTMLInputElement;
const btn = document.querySelector('button') as HTMLButtonElement;

if (userInput && btn) {
    btn.addEventListener('click', () => {
        alert(userInput.value);
    });
}