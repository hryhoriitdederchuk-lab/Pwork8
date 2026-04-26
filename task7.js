const counterElement = document.getElementById('counter');
const minusBtn = document.getElementById('minusBtn');
const plusBtn = document.getElementById('plusBtn');

let count = 0;

minusBtn.onclick = function() {
    count--;
    counterElement.innerText = count;
};

plusBtn.onclick = function() {
    count++;
    counterElement.innerText = count;
};