const SHIPPING_COST = 5.00;

// 1. GESTIÓN DEL ESTADO (localStorage)
function getCart() {
    const cartString = localStorage.getItem('cartItems');
    return cartString ? JSON.parse(cartString) : [];
}

function saveCart(cart) {
    localStorage.setItem('cartItems', JSON.stringify(cart));
}

// 2. FUNCIONES DE CARRITO
function addProductToCart(name, price) {
    let cart = getCart();
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: Date.now() + Math.random(),
            name: name,
            price: price,
            quantity: 1
        });
    }
    
    saveCart(cart);
    updateCartCount();
    // ¡CARTEL ELIMINADO!
}

function changeQuantity(id, change) {
    let cart = getCart();
    const item = cart.find(i => i.id == id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(i => i.id != id);
    }

    saveCart(cart);
    renderCart();
    // ¡CARTEL ELIMINADO!
}

function removeFromCart(id) {
    let cart = getCart();
    cart = cart.filter(item => item.id != id);
    saveCart(cart);
    renderCart();
    // ¡CARTEL ELIMINADO!
}

function checkout() {
    const totalText = document.getElementById('cartTotal').textContent;
    const total = totalText.replace('€', '').trim(); 
    
    if(parseFloat(total) > 0.00) {
         // Dejamos un cartel simple solo para la FINALIZACIÓN de la compra
         alert(`¡Compra de ${total}€ Finalizada! Gracias por tu pedido.`);
         localStorage.removeItem('cartItems');
         renderCart();
         updateCartCount();
         showPage('home');
    } else {
         alert("Tu carrito está vacío."); // Dejamos este para informar del error
    }
}

// 3. RENDERIZADO (DIBUJAR EL CARRITO)
function renderCart() {
    const listContainer = document.getElementById('cartList');
    const subtotalElement = document.getElementById('cartSubtotal');
    const totalElement = document.getElementById('cartTotal');
    const shippingElement = document.getElementById('cartShipping');
    
    let cart = getCart();
    let subtotal = 0;
    
    listContainer.innerHTML = ''; 

    if (cart.length === 0) {
        listContainer.innerHTML = '<p class="carrito-vacio">Aún no tienes productos en tu carrito. ¡Añade algunos!</p>';
        shippingElement.textContent = '0.00€';
    } else {
        shippingElement.textContent = SHIPPING_COST.toFixed(2) + '€';
        
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;
            
            const itemHTML = `
                <div class="carrito-item">
                    <div class="item-details">
                        <span class="item-nombre">${item.name}</span>
                        
                        <div class="qty-controls">
                            <button onclick="changeQuantity(${item.id}, -1)">-</button>
                            <span>${item.quantity}</span>
                            <button onclick="changeQuantity(${item.id}, 1)">+</button>
                        </div>
                        
                        <button class="btn-quitar" onclick="removeFromCart(${item.id})">Quitar Todo</button>
                    </div>
                    <span class="item-total-precio">${itemTotal.toFixed(2)}€</span>
                </div>
            `;
            listContainer.innerHTML += itemHTML;
        });
    }

    const finalTotal = subtotal + (cart.length > 0 ? SHIPPING_COST : 0);
    
    subtotalElement.textContent = subtotal.toFixed(2) + '€';
    totalElement.textContent = finalTotal.toFixed(2) + '€';
    updateCartCount(); 
}

function updateCartCount() {
    const cart = getCart();
    let totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.textContent = totalItems;
    }
}

// 4. FUNCIÓN DE NAVEGACIÓN
function showPage(pageId) {
    document.querySelectorAll('.page-section').forEach(section => {
        section.classList.remove('active');
    });

    const activeSection = document.getElementById(pageId);
    if (activeSection) {
        activeSection.classList.add('active');
        window.scrollTo(0, 0);
    }
    
    if (pageId === 'cart') {
        renderCart();
    }
}

// 5. INICIALIZACIÓN
document.addEventListener('DOMContentLoaded', () => {
    showPage('home');
    updateCartCount();
});