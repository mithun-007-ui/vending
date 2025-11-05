// Initialize cart and total
let cart = [];
let total = 0;

// Add item to cart
function addItem(name, price) {
    const qtyInput = document.getElementById(`qty-${name.toLowerCase()}`);
    const stockSpan = document.getElementById(`stock-${name.toLowerCase()}`);
    const quantity = parseInt(qtyInput.value);
    const stock = parseInt(stockSpan.innerText);

    if(quantity <= 0) {
        alert("Enter a valid quantity!");
        return;
    }

    if(quantity > stock) {
        alert(`Only ${stock} items left in stock.`);
        return;
    }

    // Update stock
    stockSpan.innerText = stock - quantity;

    // Add to cart
    const existingItem = cart.find(item => item.name === name);
    if(existingItem) {
        existingItem.quantity += quantity;
        existingItem.subtotal += quantity * price;
    } else {
        cart.push({ name, quantity, price, subtotal: quantity * price });
    }

    updateCart();
}

// Update cart display
function updateCart() {
    const cartUl = document.getElementById("cart");
    cartUl.innerHTML = "";
    total = 0;

    cart.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.name} - ${item.quantity} x ₹${item.price} = ₹${item.subtotal}`;
        cartUl.appendChild(li);
        total += item.subtotal;
    });

    document.getElementById("total").innerText = total;
}

// Apply discount
function applyDisc() {
    const code = document.getElementById("code").value.trim();
    if(code === "DIS10") {
        total = total * 0.9; // 10% discount
        document.getElementById("total").innerText = total.toFixed(2);
        alert("Discount applied!");
    } else {
        alert("Invalid discount code!");
    }
}

// Pay function
function pay() {
    const username = document.getElementById("user").value;
    const password = document.getElementById("pass").value;
    const paymentMethod = document.querySelector('input[name="pay"]:checked');

    if(!username || !password) {
        alert("Enter username and password!");
        return;
    }

    if(!paymentMethod) {
        alert("Select a payment method!");
        return;
    }

    if(cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert(`Payment of ₹${total.toFixed(2)} successful via ${paymentMethod.value}. Thank you, ${username}!`);

    // Reset cart
    cart = [];
    updateCart();

    // Reset stock quantities
    document.getElementById("stock-chips").innerText = 10;
    document.getElementById("stock-chocolate").innerText = 10;
    document.getElementById("stock-juice").innerText = 10;
    document.getElementById("stock-biscuits").innerText = 10;

    // Reset inputs
    document.getElementById("qty-chips").value = 0;
    document.getElementById("qty-chocolate").value = 0;
    document.getElementById("qty-juice").value = 0;
    document.getElementById("qty-biscuits").value = 0;
    document.getElementById("code").value = "";
    document.getElementById("user").value = "";
    document.getElementById("pass").value = "";
}
~