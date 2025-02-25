// Postmark Email Subscription Integration

const form = document.getElementById('subscription-form');
const responseMessage = document.getElementById('response-message');

// Replace with your Postmark Server Token
const POSTMARK_SERVER_TOKEN = 'YOUR_POSTMARK_SERVER_TOKEN';  // Replace with your actual token
const POSTMARK_API_URL = 'https://api.postmarkapp.com/email';

// Event listener for the subscription form submission
form.addEventListener('submit', async (event) => {
    event.preventDefault(); // Prevent default form submission behavior

    // Capture the email value from the input field
    const email = document.getElementById('email-input').value;

    // Validate email format
    if (!validateEmail(email)) {
        responseMessage.textContent = "Please enter a valid email address.";
        responseMessage.style.color = "red";
        return;
    }

    try {
        // Prepare the payload for Postmark API
        const payload = {
            "From": "your-sender-email@example.com",  // Replace with your verified Postmark sender
            "To": email,
            "Subject": "Thank you for subscribing!",
            "TextBody": "You have successfully subscribed to our newsletter!",
            "MessageStream": "outbound" // Default Postmark stream for transactional emails
        };

        // Send POST request to Postmark API
        const response = await fetch(POSTMARK_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Postmark-Server-Token': POSTMARK_SERVER_TOKEN
            },
            body: JSON.stringify(payload)
        });

        if (response.ok) {
            responseMessage.textContent = "Thank you for subscribing! A confirmation email has been sent.";
            responseMessage.style.color = "green";
            form.reset();
        } else {
            const errorData = await response.json();
            responseMessage.textContent = errorData.Message || "Something went wrong!";
            responseMessage.style.color = "red";
        }
    } catch (error) {
        console.error('Error:', error);
        responseMessage.textContent = "An error occurred. Please try again later.";
        responseMessage.style.color = "red";
    }
});

// Basic email validation function
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => {
        alert("Product added to cart!");
    });
});


// Initialize cart array
let cart = [];

// Function to handle Add to Cart
function addToCart(event) {
    const productElement = event.target.closest('.product');
    const productId = productElement.dataset.id;
    const productName = productElement.dataset.name;
    const productPrice = parseFloat(productElement.dataset.price);
    const quantity = parseInt(productElement.querySelector('input[type="number"]').value);
    const size = productElement.querySelector('select').value;

    // Check if item already in cart
    const existingProduct = cart.find(item => item.id === productId);
    if (existingProduct) {
        existingProduct.quantity += quantity;
    } else {
        cart.push({
            id: productId,
            name: productName,
            price: productPrice,
            quantity: quantity,
            size: size
        });
    }

    console.log(cart); // For debugging
    updateCartDisplay();
}

// Attach event listener to Add to Cart buttons
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', addToCart);
});

// Function to display cart (optional)
function updateCartDisplay() {
    const cartContainer = document.querySelector('.cart-display');
    cartContainer.innerHTML = ''; // Clear existing cart items

    cart.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';
        itemElement.innerHTML = `
            <p>${item.name} (Size: ${item.size})</p>
            <p>Quantity: ${item.quantity}</p>
            <p>Price: $${(item.price * item.quantity).toFixed(2)}</p>
        `;
        cartContainer.appendChild(itemElement);
    });

    // Show total price
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const totalElement = document.createElement('p');
    totalElement.innerHTML = `<strong>Total: $${totalPrice.toFixed(2)}</strong>`;
    cartContainer.appendChild(totalElement);
}

