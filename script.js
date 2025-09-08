// Создаем падающие осенние листья
function createLeaf() {
    const leaf = document.createElement('div');
    leaf.className = 'leaf';
    leaf.innerHTML = '🍂';
    leaf.style.left = Math.random() * 100 + 'vw';
    leaf.style.animationDuration = (Math.random() * 5 + 5) + 's';
    leaf.style.fontSize = (Math.random() * 20 + 15) + 'px';
    leaf.style.opacity = Math.random() * 0.7 + 0.3;
    document.body.appendChild(leaf);

    // Удаление листа после анимации
    setTimeout(() => {
        leaf.remove();
    }, 15000);
}

// Запускаем листья каждые 300ms
setInterval(createLeaf, 300);

// Добавляем начальные листья
for (let i = 0; i < 15; i++) {
    createLeaf();
}