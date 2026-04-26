const toggleBtn = document.getElementById('toggleBtn');
const textToHide = document.getElementById('text');

toggleBtn.onclick = function() {
    textToHide.classList.toggle('hidden');
    
    // Креативна зміна тексту на самій кнопці
    if (textToHide.classList.contains('hidden')) {
        toggleBtn.innerText = "Показати";
    } else {
        toggleBtn.innerText = "Сховати";
    }
};