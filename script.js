// Корзина
let cart = [];
const cartCountElement = document.querySelector('.cart-count');
const cartItemsElement = document.getElementById('cartItems');
const cartTotalElement = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');

// Функция для переключения табов из dropdown
function showTab(tabId) {
    const tab = new bootstrap.Tab(document.getElementById(tabId + '-tab'));
    tab.show();
}

// Добавление в корзину
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', function() {
        const name = this.getAttribute('data-name');
        const price = parseInt(this.getAttribute('data-price'));
        
        // Добавляем товар в корзину
        const existingItem = cart.find(item => item.name === name);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }
        
        updateCart();
        
        // Визуальный фидбэк
        const originalText = this.textContent;
        this.textContent = 'Добавлено!';
        this.classList.add('btn-success');
        this.classList.remove('btn-primary');
        
        setTimeout(() => {
            this.textContent = originalText;
            this.classList.remove('btn-success');
            this.classList.add('btn-primary');
        }, 2000);
    });
});

// Обновление корзины
function updateCart() {
    // Обновляем счетчик
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.textContent = totalItems;
    
    // Обновляем содержимое корзины
    if (cart.length === 0) {
        cartItemsElement.innerHTML = '<p class="text-muted">Корзина пуста</p>';
        checkoutBtn.disabled = true;
    } else {
        cartItemsElement.innerHTML = cart.map(item => `
            <div class="d-flex justify-content-between align-items-center mb-3 p-2 border-bottom">
                <div class="flex-grow-1">
                    <strong class="d-block">${item.name}</strong>
                    <small class="text-muted">${item.price} ₽ × ${item.quantity}</small>
                </div>
                <div class="text-end">
                    <strong>${item.price * item.quantity} ₽</strong>
                    <button class="btn btn-sm btn-outline-danger ms-2 remove-from-cart" data-name="${item.name}">×</button>
                </div>
            </div>
        `).join('');
        checkoutBtn.disabled = false;
        
        // Добавляем обработчики для кнопок удаления
        document.querySelectorAll('.remove-from-cart').forEach(button => {
            button.addEventListener('click', function() {
                const itemName = this.getAttribute('data-name');
                cart = cart.filter(item => item.name !== itemName);
                updateCart();
            });
        });
    }
    
    // Обновляем итоговую сумму
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalElement.textContent = total;
}

// Валидация формы бронирования
const bookingForm = document.getElementById('bookingForm');
bookingForm.addEventListener('submit', function(event) {
    event.preventDefault();
    if (!this.checkValidity()) {
        event.stopPropagation();
    } else {
        // Здесь можно отправить данные на сервер
        alert('Столик успешно забронирован! Мы свяжемся с вами для подтверждения.');
        const modal = bootstrap.Modal.getInstance(document.getElementById('bookingModal'));
        modal.hide();
        this.reset();
        this.classList.remove('was-validated');
    }
    
    this.classList.add('was-validated');
}, false);

// Плавная прокрутка для якорных ссылок
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Оформление заказа
checkoutBtn.addEventListener('click', function() {
    if (cart.length > 0) {
        alert(`Заказ оформлен! Сумма: ${cartTotalElement.textContent} ₽`);
        cart = [];
        updateCart();
        const offcanvas = bootstrap.Offcanvas.getInstance(document.getElementById('cartOffcanvas'));
        offcanvas.hide();
    }
});