const input = document.querySelector('.input');
const btn = document.querySelector('.btn');

btn.addEventListener('click', () => {
    const text = input.value;
    console.log(text);
    alert(text);
});