// Прокрутка карточек в блоке "Причины посетить Самарканд"
const reasonsTrack = document.getElementById('reasonsTrack');

function scrollReasons(direction) {
    if (!reasonsTrack) return;
    reasonsTrack.scrollBy({ left: direction * 240, behavior: 'smooth' });
}

// Каждая панель ("О нас", "Контакты") открывается и закрывается независимо
function togglePanel(id) {
    const panel = document.getElementById(id);
    if (!panel) return;
    const isOpen = panel.classList.toggle('is-open');
    const header = panel.querySelector('.panel-header');
    if (header) header.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
}

// Модальное окно "Подробнее" для карточек туров
const tourModal = document.getElementById('tourModal');

function openTourModal(btn) {
    if (!tourModal) return;

    document.getElementById('tourModalImg').src = btn.dataset.img;
    document.getElementById('tourModalImg').alt = btn.dataset.name;
    document.getElementById('tourModalTitle').textContent = btn.dataset.name;
    document.getElementById('tourModalDays').textContent = btn.dataset.days;
    document.getElementById('tourModalPrice').textContent = btn.dataset.price;
    document.getElementById('tourModalDesc').textContent = btn.dataset.desc;

    tourModal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
}

function closeTourModal() {
    if (!tourModal) return;
    tourModal.classList.remove('is-open');
    document.body.style.overflow = '';
}

document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeTourModal();
});

// Отправка формы заказа тура с базовой проверкой полей
const orderForm = document.getElementById('orderForm');
const phoneHint = document.getElementById('phoneHint');

if (orderForm) {
    orderForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const phone = document.getElementById('fPhone');
        const phonePattern = /^[0-9+\s\-()]{7,20}$/;

        if (!orderForm.checkValidity() || !phonePattern.test(phone.value)) {
            orderForm.reportValidity();
            phoneHint.textContent = phonePattern.test(phone.value)
                ? ''
                : 'Проверьте номер телефона';
            return;
        }

        phoneHint.textContent = '';
        alert('Ваша заявка успешно отправлена!');
        orderForm.reset();
    });
}