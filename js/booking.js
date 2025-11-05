// Booking Form Handling and WhatsApp Integration
document.addEventListener('DOMContentLoaded', function () {
    const bookingForm = document.getElementById('bookingForm');
    const orderSummary = document.getElementById('orderSummary');
    const orderItems = document.getElementById('orderItems');
    const orderTotal = document.getElementById('orderTotal');

    // Load cart items into order summary
    loadOrderSummary();

    // Handle form submission
    if (bookingForm) {
        bookingForm.addEventListener('submit', handleBookingSubmit);
    }
});

// ✅ Load order summary from cart
function loadOrderSummary() {
    const cart = getCart();
    const orderItems = document.getElementById('orderItems');
    const orderTotal = document.getElementById('orderTotal');

    if (!cart || cart.length === 0) {
        // Redirect to cakes page if cart is empty
        window.location.href = 'cakes.html';
        return;
    }

    let total = 0;
    let itemsHtml = '';

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        itemsHtml += `
            <div class="order-item">
                <span>${item.name} - ${item.weightText} × ${item.quantity}</span>
                <span>₹${itemTotal}</span>
            </div>
        `;
    });

    if (orderItems) orderItems.innerHTML = itemsHtml;
    if (orderTotal) orderTotal.textContent = `₹${total}`;
}

// ✅ Handle booking form submission
function handleBookingSubmit(event) {
    event.preventDefault();

    const formData = {
        name: document.getElementById('customerName').value.trim(),
        address: document.getElementById('customerAddress').value.trim(),
        phone: document.getElementById('customerPhone').value.trim(),
        message: document.getElementById('customerMessage').value.trim()
    };

    // Validate form
    if (!validateForm(formData)) return;

    // Get cart
    const cart = getCart();
    if (!cart || cart.length === 0) {
        alert('Your cart is empty. Please add items to your cart first.');
        window.location.href = 'cakes.html';
        return;
    }

    // ✅ Build WhatsApp URL
    const phoneNumber = '9744046280'; // Replace with your number
    const whatsappMessage = formatWhatsAppMessage(formData, cart);
    const whatsappUrl = `https://wa.me/${phoneNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(whatsappMessage)}`;

    // ✅ Open WhatsApp properly on both mobile and desktop
    if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
        window.location.href = whatsappUrl; // works best on mobile
    } else {
        window.open(whatsappUrl, '_blank'); // works on desktop
    }

    // Clear cart and show success
    clearCart();
    showSuccessMessage();

    // Reset form
    document.getElementById('bookingForm').reset();
}

// ✅ Validate form data
function validateForm(formData) {
    if (!formData.name) {
        alert('Please enter your name.');
        document.getElementById('customerName').focus();
        return false;
    }

    if (!formData.address) {
        alert('Please enter your address.');
        document.getElementById('customerAddress').focus();
        return false;
    }

    if (!formData.phone) {
        alert('Please enter your phone number.');
        document.getElementById('customerPhone').focus();
        return false;
    }

    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(formData.phone.replace(/[^0-9]/g, ''))) {
        alert('Please enter a valid 10-digit phone number.');
        document.getElementById('customerPhone').focus();
        return false;
    }

    return true;
}

// ✅ Format WhatsApp message
function formatWhatsAppMessage(formData, cart) {
    let message = `New Cake Order 🍰\n\n`;
    message += `Name: ${formData.name}\n`;
    message += `Address: ${formData.address}\n`;
    message += `Phone: ${formData.phone}\n\n`;
    message += `Order Details:\n`;

    let total = 0;
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        message += `${index + 1}. ${item.name} - ${item.weightText} - Qty: ${item.quantity} - ₹${itemTotal}\n`;
    });

    message += `\nTotal: ₹${total}\n`;
    if (formData.message) message += `\nMessage: ${formData.message}`;
    return message;
}

// ✅ Show success message
function showSuccessMessage() {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.innerHTML = `
        <div class="success-content">
            <div class="success-icon">✅</div>
            <h3>Order Submitted Successfully!</h3>
            <p>We've opened WhatsApp for you. Please send the message to confirm your order.</p>
            <p>Your cart has been cleared.</p>
            <a href="cakes.html" class="btn btn-primary">Continue Shopping</a>
        </div>
    `;
    document.body.appendChild(successDiv);

    setTimeout(() => successDiv.classList.add('show'), 10);

    // Auto hide after 5s or click
    setTimeout(() => {
        successDiv.classList.remove('show');
        setTimeout(() => successDiv.remove(), 300);
    }, 5000);

    successDiv.addEventListener('click', () => {
        successDiv.classList.remove('show');
        setTimeout(() => successDiv.remove(), 300);
    });
}

// ✅ Add success message styles
const style = document.createElement('style');
style.textContent = `
.success-message {
    position: fixed;
    top: 0; left: 0;
    width: 100%; height: 100%;
    background: rgba(0,0,0,0.5);
    display: flex; align-items: center; justify-content: center;
    z-index: 3000; opacity: 0;
    transition: opacity 0.3s ease;
}
.success-message.show { opacity: 1; }
.success-content {
    background: white;
    padding: 3rem;
    border-radius: 20px;
    text-align: center;
    max-width: 500px;
    margin: 20px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
    transform: scale(0.9);
    transition: transform 0.3s ease;
}
.success-message.show .success-content { transform: scale(1); }
.success-icon { font-size: 4rem; margin-bottom: 1rem; }
.success-content h3 { color: #FF8C94; margin-bottom: 1rem; font-size: 1.8rem; }
.success-content p { color: #6B6B6B; margin-bottom: 1rem; line-height: 1.6; }
`;
document.head.appendChild(style);
