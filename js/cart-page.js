function formatPrice(price) {
    return `$${Number(price).toFixed(2)}`;
}

function createOptionLine(label, value) {
    if (!value || value === "Select Device") return "";
    return `<p><strong>${label}:</strong> ${value}</p>`;
}

function renderCart() {
    const cartItemsWrap = document.getElementById("cart-items");
    const cartTotalEl = document.getElementById("cart-total");
    const cartCountEl = document.getElementById("cart-count");

    const cart = getCart();

    if (!cart.length) {
        cartItemsWrap.innerHTML = `
            <div class="empty-cart-message">
                <h3>Your cart is empty</h3>
                <p>Browse the shop to add products.</p>
                <a href="shop.html" class="shop-button">Go to Shop</a>
            </div>
        `;
        cartTotalEl.textContent = "$0.00";
        cartCountEl.textContent = "0";
        return;
    }

    let html = "";

    cart.forEach((item, index) => {
        const quantity = Number(item.quantity) || 1;
        const itemTotal = (Number(item.price) || 0) * quantity;

        html += `
            <article class="cart-item-card">
                <div class="cart-item-image-wrap">
                    <img src="${item.image || 'images/placeholder.jpg'}" alt="${item.name}" class="cart-item-image">
                </div>

                <div class="cart-item-details">
                    <h3>${item.name}</h3>

                    ${createOptionLine("Measurement", item.measurement)}
                    ${createOptionLine("Device", item.deviceOptionLabel)}
                    ${createOptionLine("Rubber Band Color", item.bandColorLabel)}
                    ${createOptionLine("Weight", item.weightOptionLabel)}
                    ${createOptionLine("Size", item.sizeOptionLabel)}
                    ${createOptionLine("Color", item.colorOptionLabel)}

                    <p><strong>Quantity:</strong> ${quantity}</p>
                    <p class="cart-item-price"><strong>Price:</strong> ${formatPrice(itemTotal)}</p>

                    <button class="remove-item-button" data-index="${index}">Remove</button>
                </div>
            </article>
        `;
    });

    cartItemsWrap.innerHTML = html;
    cartTotalEl.textContent = formatPrice(getCartTotal());
    cartCountEl.textContent = String(getCartCount());

    bindRemoveButtons();
}

function bindRemoveButtons() {
    const removeButtons = document.querySelectorAll(".remove-item-button");

    removeButtons.forEach(button => {
        button.addEventListener("click", () => {
            const index = Number(button.dataset.index);
            removeCartItem(index);
            renderCart();
        });
    });
}

document.getElementById("clear-cart-button").addEventListener("click", () => {
    clearCart();
    document.getElementById("checkout-message").textContent = "Cart cleared.";
    renderCart();
});

document.getElementById("checkout-button").addEventListener("click", async () => {
    const button = document.getElementById("checkout-button");
    const message = document.getElementById("checkout-message");
    const cart = getCart();

    if (!cart.length) {
        message.textContent = "Your cart is empty.";
        return;
    }

    try {
        button.disabled = true;
        button.textContent = "Redirecting to secure checkout...";
        message.textContent = "";

        const response = await fetch("/.netlify/functions/create-checkout-session", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ cart })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Unable to start checkout.");
        }

        if (!data.url) {
            throw new Error("No checkout URL was returned.");
        }

        window.location.href = data.url;
    } catch (error) {
        button.disabled = false;
        button.textContent = "Proceed to Checkout";
        message.textContent = error.message || "Checkout failed.";
    }
});

renderCart();


//copy to cart function
const copyCartButton = document.getElementById("copy-cart-button");

if (copyCartButton) {
    copyCartButton.addEventListener("click", async () => {
        const cart = JSON.parse(localStorage.getItem("kravenCart")) || [];

        if (cart.length === 0) {
            alert("Your cart is empty.");
            return;
        }

        let text = "Kraven Tape Cart Request:\n\n";

        cart.forEach((item, index) => {
            text += `${index + 1}. ${item.name || "Unnamed Item"}\n`;

            const excludedKeys = [
                "name",
                "price",
                "quantity",
                "image",
                "images",
                "slug",
                "shortDescription",
                "seoDescription",
                "description"
            ];

            const displayPairs = [
                ["material", "materialLabel"],
                ["sizeOption", "sizeOptionLabel"],
                ["colorOption", "colorOptionLabel"],
                ["bandColor", "bandColorLabel"],
                ["weightOption", "weightOptionLabel"],
                ["deviceOption", "deviceOptionLabel"],
                ["measurement", "measurementLabel"],
                ["length", "lengthLabel"]
            ];

            const usedKeys = new Set();

            const formatLabel = (key) =>
                key
                    .replace(/Label$/, "")
                    .replace(/([A-Z])/g, " $1")
                    .replace(/[_-]+/g, " ")
                    .replace(/\s+/g, " ")
                    .trim()
                    .replace(/^./, str => str.toUpperCase());

            // Prefer the nicer display labels first
            displayPairs.forEach(([rawKey, labelKey]) => {
                const value =
                    item[labelKey] !== undefined && item[labelKey] !== null && item[labelKey] !== ""
                        ? item[labelKey]
                        : item[rawKey];

                if (value !== undefined && value !== null && value !== "") {
                    text += `${formatLabel(rawKey)}: ${value}\n`;
                    usedKeys.add(rawKey);
                    usedKeys.add(labelKey);
                }
            });

            // Then include any remaining simple fields not already handled
            Object.entries(item).forEach(([key, value]) => {
                if (excludedKeys.includes(key)) return;
                if (usedKeys.has(key)) return;
                if (value === undefined || value === null || value === "") return;
                if (typeof value === "object") return;

                const label = formatLabel(key);
                text += `${label}: ${value}\n`;
            });

            text += `Price: $${item.price}\n`;

            if (item.quantity && Number(item.quantity) > 1) {
                text += `Quantity: ${item.quantity}\n`;
            }

            text += "\n";
        });

        try {
            await navigator.clipboard.writeText(text);
            alert("Cart copied! Paste it into the Contact form.");
        } catch (error) {
            console.error("Clipboard copy failed:", error);
            alert("Unable to copy cart.");
        }
    });
}