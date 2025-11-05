// Cart Management with localStorage

const CART_KEY = 'sweetslice_cart';

// Get cart from localStorage
function getCart() {
    const cartJson = localStorage.getItem(CART_KEY);
    return cartJson ? JSON.parse(cartJson) : [];
}

// Save cart to localStorage
function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

// Add item to cart
function addItemToCart(item) {
    const cart = getCart();
    const existingItem = cart.find(cartItem => 
        cartItem.id === item.id && cartItem.weight === item.weight
    );

    if (existingItem) {
        existingItem.quantity += item.quantity;
    } else {
        cart.push(item);
    }

    saveCart(cart);
    updateCartCount();
    return cart;
}

// Remove item from cart
function removeItemFromCart(index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    updateCartCount();
    return cart;
}

// Update item quantity in cart
function updateItemQuantity(index, quantity) {
    const cart = getCart();
    if (cart[index]) {
        if (quantity <= 0) {
            cart.splice(index, 1);
        } else {
            cart[index].quantity = quantity;
        }
        saveCart(cart);
        updateCartCount();
    }
    return cart;
}

// Clear cart
function clearCart() {
    localStorage.removeItem(CART_KEY);
    updateCartCount();
}

// Get cart total
function getCartTotal() {
    const cart = getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Get cart item count
function getCartItemCount() {
    const cart = getCart();
    return cart.reduce((count, item) => count + item.quantity, 0);
}

// Update cart count in navbar
function updateCartCount() {
    const cartCountElements = document.querySelectorAll('.cart-count');
    const count = getCartItemCount();
    
    cartCountElements.forEach(element => {
        if (count > 0) {
            element.textContent = count;
            element.style.display = 'inline-block';
        } else {
            element.style.display = 'none';
        }
    });
}

// Format cart items for display
function formatCartItems() {
    const cart = getCart();
    return cart.map(item => ({
        name: item.name,
        weight: item.weightText,
        quantity: item.quantity,
        price: item.price,
        total: item.price * item.quantity
    }));
}

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
});

// Export functions for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        getCart,
        saveCart,
        addItemToCart,
        removeItemFromCart,
        updateItemQuantity,
        clearCart,
        getCartTotal,
        getCartItemCount,
        updateCartCount,
        formatCartItems
    };
}

