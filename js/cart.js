function getCart() {
    return JSON.parse(localStorage.getItem("kravenCart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("kravenCart", JSON.stringify(cart));
}

function addToCart(item) {
    const cart = getCart();
    cart.push(item);
    saveCart(cart);
}

function removeCartItem(index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
}

function clearCart() {
    localStorage.removeItem("kravenCart");
}

function getCartTotal() {
    const cart = getCart();
    return cart.reduce((sum, item) => {
        return sum + (Number(item.price) || 0) * (Number(item.quantity) || 1);
    }, 0);
}

function getCartCount() {
    const cart = getCart();
    return cart.reduce((count, item) => {
        return count + (Number(item.quantity) || 1);
    }, 0);
}



