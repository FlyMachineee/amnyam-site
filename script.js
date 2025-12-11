const images = document.querySelectorAll('.amnyam')
const left = document.getElementById('leftArrow')
const right = document.getElementById('rightArrow')

// Индекс центрального амняма
let centerIndex = 0;

// Функция обновления классов для визуальных эффектов
function startRain(chosenIndex) {
    const carousel = document.getElementById('carousel');
    const leftArrow = document.getElementById('leftArrow');
    const rightArrow = document.getElementById('rightArrow');
    const gameArea = document.getElementById('gameArea');

    // Скрываем карусель и стрелки
    carousel.style.display = 'none';
    leftArrow.style.display = 'none';
    rightArrow.style.display = 'none';
    gameArea.style.display = 'block';

     // Создаём контейнер для кнопок
    let buttonContainer = document.createElement('div');
    buttonContainer.style.position = 'absolute';
    buttonContainer.style.top = 0;
    buttonContainer.style.left = 0;
    buttonContainer.style.width = '100%';
    buttonContainer.style.height = '100%';
    buttonContainer.style.pointerEvents = 'none';
    gameArea.appendChild(buttonContainer);

    // Кнопка Назад — сразу видна
    const backBtn = document.createElement('button');
    backBtn.textContent = 'Назад';
    backBtn.style.position = 'absolute';
    backBtn.style.top = '20px';
    backBtn.style.left = '20px';
    backBtn.style.fontSize = '20px';
    backBtn.style.pointerEvents = 'auto';
    backBtn.style.zIndex = 1000;
    buttonContainer.appendChild(backBtn);

    backBtn.addEventListener('click', () => {
        // Убираем все амнямы
        const drops = document.querySelectorAll('#gameArea .amnyam');
        drops.forEach(d => d.remove());

        // Убираем весь контейнер с кнопками
        if (buttonContainer) {
            buttonContainer.remove();
        }

        // Показываем карусель и стрелки
        carousel.style.display = 'flex';
        leftArrow.style.display = 'block';
        rightArrow.style.display = 'block';
    });


    const numDrops = 30; // количество амнямов
    let landedCount = 0;

    const amnyamHeight = 100; // высота амняма
    const minY = 50;
    const maxY = window.innerHeight - 50;

    // Вычисляем полосы падения
    const totalHeight = maxY - minY;
    const stepY = totalHeight / numDrops;

    for (let i = 0; i < numDrops; i++) {
        const drop = document.createElement('img');
        drop.src = images[chosenIndex].src;
        drop.classList.add('amnyam');
        drop.style.position = 'absolute';
        drop.style.top = `${minY - amnyamHeight}px`; // старт прямо над полосой
        drop.style.left = Math.random() * (window.innerWidth - amnyamHeight) + 'px';
        drop.style.width = amnyamHeight + 'px';
        drop.style.opacity = 0;
        gameArea.appendChild(drop);

        // Нижние амнямы приземляются первыми, верхние — позже
        const targetY = maxY - i * stepY;

        const delay = i * 200; // нижние падают первыми
        setTimeout(() => {
            fallInLane(drop, targetY, () => {
                landedCount++;
                if (landedCount === numDrops) {
                    showJumpButton();
                }
            });
        }, delay);
    }


    function fallInLane(dropElement, targetY, callback) {
        let y = parseFloat(dropElement.style.top);
        dropElement.style.opacity = 1;

        function animate() {
            y += 5; // скорость падения
            if (y < targetY) {
                dropElement.style.top = y + 'px';
                requestAnimationFrame(animate);
            } else {
                // squash & bounce
                dropElement.style.top = targetY + 'px';
                dropElement.style.transition = 'transform 0.1s';
                dropElement.style.transform = 'scaleY(0.7)'; // немного сжимаем

                setTimeout(() => {
                    dropElement.style.transform = 'scaleY(1)'; // возвращаем в норму
                    setTimeout(() => {
                        dropElement.style.transition = ''; // убираем transition
                        if (callback) callback();
                    }, 100);
                }, 100);
            }
        }

        animate();
    }


    function showJumpButton() {
        const buttonContainer = document.getElementById('buttonContainer');

        const jumpBtn = document.createElement('button');
        jumpBtn.textContent = 'Прыгать!';
        jumpBtn.style.position = 'absolute';
        jumpBtn.style.top = '20px';
        jumpBtn.style.left = '50%';
        jumpBtn.style.transform = 'translateX(-50%)';
        jumpBtn.style.fontSize = '24px';
        jumpBtn.style.padding = '10px 20px';
        jumpBtn.style.cursor = 'pointer';
        jumpBtn.style.pointerEvents = 'auto'; // чтобы кнопка была кликабельной
        buttonContainer.appendChild(jumpBtn);

        jumpBtn.addEventListener('click', () => {
            startJumping();
        });
    }
}

function startJumping() {
    const drops = document.querySelectorAll('#gameArea .amnyam');
    const gameArea = document.getElementById('gameArea');

    let jumping = true;

    // Создаём контейнер для кнопок
    const buttonContainer = document.createElement('div');
    buttonContainer.style.position = 'absolute';
    buttonContainer.style.top = 0;
    buttonContainer.style.left = 0;
    buttonContainer.style.width = '100%';
    buttonContainer.style.height = '100%';
    buttonContainer.style.pointerEvents = 'none';
    gameArea.appendChild(buttonContainer);

    // Кнопка Стоп
    const stopBtn = document.createElement('button');
    stopBtn.textContent = 'Стоп';
    stopBtn.style.position = 'absolute';
    stopBtn.style.top = '60px';
    stopBtn.style.right = '20px';
    stopBtn.style.fontSize = '20px';
    stopBtn.style.pointerEvents = 'auto'; // кликабельна
    stopBtn.style.zIndex = 1000;
    buttonContainer.appendChild(stopBtn);

    stopBtn.addEventListener('click', () => {
        jumping = false;          // останавливаем прыжки
        stopBtn.disabled = true;  // делаем кнопку неактивной
        stopBtn.style.opacity = 0.5; 
    });

    // Функция прыжка одного амняма
    function jump(drop) {
        if (!jumping) return;

        drop.style.transition = 'transform 0.1s';
        drop.style.transform = 'scaleY(0.7)'; // приседание

        setTimeout(() => {
            drop.style.transition = 'transform 0.3s ease-out';
            drop.style.transform = 'translateY(-80px) scaleY(1)'; // прыжок вверх
            setTimeout(() => {
                drop.style.transition = 'transform 0.1s';
                drop.style.transform = 'translateY(0) scaleY(0.7)'; // приземление с squash
                setTimeout(() => {
                    drop.style.transform = 'scaleY(1)'; // обратно в норму
                    setTimeout(() => jump(drop), Math.random() * 1000 + 200); // повтор
                }, 100);
            }, 300);
        }, 100);
    }

    // Запускаем прыжки всех амнямов
    drops.forEach(drop => jump(drop));

    // Обработчик кнопки Назад
    backBtn.addEventListener('click', () => {
        jumping = false;
        drops.forEach(d => d.remove());
        buttonContainer.remove();
        document.getElementById('carousel').style.display = 'flex';
        document.getElementById('leftArrow').style.display = 'block';
        document.getElementById('rightArrow').style.display = 'block';
    });

    // Обработчик кнопки Стоп
    stopBtn.addEventListener('click', () => {
        jumping = false;
        buttonContainer.remove(); // убираем кнопки
    });
}








function createRain(chosenIndex) {
    const gameArea = document.getElementById('gameArea');
    const numDrops = 30; // сколько амнямов

    for (let i = 0; i < numDrops; i++) {
        const drop = document.createElement('img');
        drop.src = images[chosenIndex].src;
        drop.classList.add('amnyam');
        drop.style.position = 'absolute';
        drop.style.top = '-100px';
        drop.style.left = Math.random() * (window.innerWidth - 100) + 'px';
        drop.style.width = '100px';
        drop.style.opacity = 0;
        gameArea.appendChild(drop);

        // Задержка, чтобы не падали все сразу
        const delay = Math.random() * 2000;
        setTimeout(() => fall(drop), delay);
    }
}

function updateCarousel() {
    images.forEach((img, index) => {
        img.classList.remove('side', 'far');

        const distance = Math.abs(index - centerIndex);
        if (distance === 1) img.classList.add('side');
        else if (distance >= 2) img.classList.add('far');
    });
}

images.forEach((img, index) => {
    img.addEventListener('click', () => {
        startRain(index);
    });
});



// Обработчики листания
left.addEventListener('click', () => {
    centerIndex--;
    if (centerIndex < 0) centerIndex = images.length - 1; 
    updateCarousel();
});

right.addEventListener('click', () => {
    centerIndex++;
    if (centerIndex >= images.length) centerIndex = images.length = 0;
    updateCarousel();
});

updateCarousel();