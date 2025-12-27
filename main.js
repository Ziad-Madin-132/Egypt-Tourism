const darkBtn = document.createElement('button');
darkBtn.innerHTML = '<i class="fas fa-moon"></i>';
darkBtn.className = 'dark-btn';
document.body.appendChild(darkBtn);

darkBtn.onclick = function () {
    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {
        darkBtn.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        darkBtn.innerHTML = '<i class="fas fa-moon"></i>';
    }
};