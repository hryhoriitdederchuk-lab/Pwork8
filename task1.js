let target = Math.floor(Math.random() * 100) + 1; 
let guess = null;
let attempts = 0;

while (guess !== target) {
    guess = parseInt(prompt("Вгадайте число від 1 до 100:"));
    attempts++; 

    if (guess > target) {
        alert("Забагато!"); 
    } else if (guess < target) {
        alert("Замало!"); 
    }
}
alert(`Вітаємо! Ви вгадали число ${target} за ${attempts} спроб.`);