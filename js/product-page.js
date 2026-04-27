const STORE_STATUS = {
    vacationMode: false,
    vacationMessage: "Kraven Tape is temporarily closed. Please check back soon."
};

function getSlugFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const querySlug = params.get("slug");

    if (querySlug) {
        return querySlug;
    }

    const pathParts = window.location.pathname.split("/").filter(Boolean);

    if (pathParts[0] === "products" && pathParts[1]) {
        return pathParts[1];
    }

    return null;
}

function findProduct(slug) {
    return PRODUCTS.find(product =>
        product.slug === slug ||
        (product.aliases && product.aliases.includes(slug))
    );
}

function fillSelect(selectEl, items) {
    selectEl.innerHTML = "";

    items.forEach(item => {
        const option = document.createElement("option");
        option.value = item.value;
        option.textContent = item.label;
        option.dataset.price = item.price;
        selectEl.appendChild(option);
    });
}

function getSelectedOptionPrice(selectEl) {
    if (!selectEl || !selectEl.options.length) return 0;
    return parseFloat(selectEl.options[selectEl.selectedIndex].dataset.price || 0);
}

function getMeasurementRangePrice(product, measurementValue) {

    if (
        !product.measurement ||
        !product.measurement.enabled ||
        isNaN(measurementValue)
    ) {
        return 0;
    }

    const ranges = product.measurement.ranges || [];

    for (const range of ranges) {
        if (measurementValue <= range.max) {
            return range.price;
        }
    }

    return ranges.length ? ranges[ranges.length - 1].price : 0;
}

function calculatePrice(product) {
    let price = product.basePrice;

    const measurementInput = document.getElementById("measurement-input");
    const deviceOption = document.getElementById("device-option");
    const bandColor = document.getElementById("band-color");
    const weightOption = document.getElementById("weight-option");
    const sizeOption = document.getElementById("size-option");
    const colorOption = document.getElementById("color-option");

    if (product.measurement.enabled) {
        const measurementValue = parseFloat(measurementInput.value);
        price += getMeasurementRangePrice(product, measurementValue);
    }

    price += getSelectedOptionPrice(deviceOption);
    price += getSelectedOptionPrice(bandColor);
    price += getSelectedOptionPrice(weightOption);
    price += getSelectedOptionPrice(sizeOption);
    price += getSelectedOptionPrice(colorOption);

    document.getElementById("price").textContent = `$${price.toFixed(2)}`;
    return price;
}

function buildGallery(images, productName) {
    const mainImage = document.getElementById("main-product-image");
    const thumbnailRow = document.getElementById("thumbnail-row");

    thumbnailRow.innerHTML = "";

    if (!images || !images.length) {
        mainImage.style.display = "none";
        return;
    }

    mainImage.style.display = "block";
    mainImage.src = images[0];
    mainImage.alt = productName;

    images.forEach((src, index) => {
        const thumb = document.createElement("img");
        thumb.src = src;
        thumb.alt = `${productName} view ${index + 1}`;
        thumb.className = "thumbnail-image";

        if (index === 0) {
            thumb.classList.add("active");
        }

        thumb.addEventListener("click", () => {
            mainImage.src = src;
            mainImage.alt = `${productName} view ${index + 1}`;

            document
                .querySelectorAll(".thumbnail-image")
                .forEach(img => img.classList.remove("active"));

            thumb.classList.add("active");
        });

        thumbnailRow.appendChild(thumb);
    });
}

function setupField(wrapId, selectId, items) {
    const wrap = document.getElementById(wrapId);
    const select = document.getElementById(selectId);

    if (items && items.length > 0) {
        wrap.style.display = "block";
        fillSelect(select, items);
    } else {
        wrap.style.display = "none";
    }
}

function setupMeasurement(product) {
    const measurementWrap = document.getElementById("measurement-wrap");
    const measurementLabel = document.getElementById("measurement-label");
    const measurementInput = document.getElementById("measurement-input");
    const measurementHelp = document.getElementById("measurement-help");

    if (product.measurement.enabled) {
        measurementWrap.style.display = "block";
        measurementLabel.textContent = product.measurement.label;
        measurementInput.placeholder = product.measurement.placeholder;
        measurementHelp.textContent = product.measurement.help || "";
    } else {
        measurementWrap.style.display = "none";
    }
}

function setupProductVideo(product) {
    const videoWrap = document.getElementById("product-video-wrap");
    const videoEl = document.getElementById("product-video");

    if (!videoWrap || !videoEl) return;

    if (product.video && product.video.src) {
        videoWrap.style.display = "block";
        videoEl.src = product.video.src;
        videoEl.poster = product.video.poster || "";
        videoEl.setAttribute("aria-label", `${product.name} product video`);

        if (product.video.type) {
            videoEl.type = product.video.type;
        }
    } else {
        videoWrap.style.display = "none";
        videoEl.removeAttribute("src");
        videoEl.removeAttribute("poster");
    }
}


function setupProductPage(product) {

    // Store closed
    if (STORE_STATUS.vacationMode) {
        document.querySelector(".product-page .container").innerHTML = `
            <h2>Store Temporarily Closed</h2>
            <p>${STORE_STATUS.vacationMessage}</p>
        `;
        return;
    }

    // Product out of stock
    if (product.inStock === false) {
        const addBtn = document.getElementById("add-to-cart");
        if (addBtn) {
            addBtn.disabled = true;
            addBtn.textContent = product.stockMessage || "Out of Stock";
        }
    }
    document.getElementById("page-title").textContent = `${product.name} | Kraven Tape`;
    document.title = `${product.name} | Kraven Tape`;

    const metaDescription = document.getElementById("meta-description");
    if (metaDescription) {
        metaDescription.setAttribute(
            "content",
            product.seoDescription ||
            product.shortDescription ||
            `${product.name} by Kraven Tape`
        );
    }

    const canonicalUrl = document.getElementById("canonical-url");
    if (canonicalUrl) {
        canonicalUrl.setAttribute(
            "href",
            `${window.location.origin}/products/${product.slug}`
        );
    }

    document.getElementById("product-name").textContent = product.name;
    document.getElementById("product-short-description").textContent = product.shortDescription || "";
    document.getElementById("product-description").innerHTML = product.description || "";
    document.getElementById("product-note-text").textContent = product.note || "";

    buildGallery(product.images, product.name);
    setupProductVideo(product);
    setupMeasurement(product);

    setupField("device-wrap", "device-option", product.deviceOptions);
    setupField("band-wrap", "band-color", product.bandColors);
    setupField("weight-wrap", "weight-option", product.weightOptions);
    setupField("size-wrap", "size-option", product.sizeOptions);
    setupField("color-wrap", "color-option", product.colorOptions);

    const measurementInput = document.getElementById("measurement-input");
    const deviceOption = document.getElementById("device-option");
    const bandColor = document.getElementById("band-color");
    const weightOption = document.getElementById("weight-option");
    const sizeOption = document.getElementById("size-option");
    const colorOption = document.getElementById("color-option");

    calculatePrice(product);

    measurementInput.addEventListener("input", function () {
        let value = this.value;

        value = value.replace(/[^0-9.]/g, "");

        const parts = value.split(".");
        if (parts.length > 2) {
            value = parts[0] + "." + parts.slice(1).join("");
        }

        this.value = value;
        calculatePrice(product);
    });

    

    deviceOption.addEventListener("change", () => calculatePrice(product));
    bandColor.addEventListener("change", () => calculatePrice(product));
    weightOption.addEventListener("change", () => calculatePrice(product));
    sizeOption.addEventListener("change", () => calculatePrice(product));
    colorOption.addEventListener("change", () => calculatePrice(product));

    document.getElementById("add-to-cart").addEventListener("click", () => {
        const finalPrice = calculatePrice(product);

        const cartItem = {
            slug: product.slug,
            name: product.name,
            price: finalPrice,
            image: product.images[0] || "",
            quantity: 1,
            measurement: product.measurement.enabled && measurementInput.value.trim() !== ""
                ? `${measurementInput.value.trim()}"`
                : "",

            deviceOption: deviceOption.options.length ? deviceOption.value : "",
            deviceOptionLabel: deviceOption.options.length ? deviceOption.options[deviceOption.selectedIndex].textContent : "",

            bandColor: bandColor.options.length ? bandColor.value : "",
            bandColorLabel: bandColor.options.length ? bandColor.options[bandColor.selectedIndex].textContent : "",

            weightOption: weightOption.options.length ? weightOption.value : "",
            weightOptionLabel: weightOption.options.length ? weightOption.options[weightOption.selectedIndex].textContent : "",

            sizeOption: sizeOption.options.length ? sizeOption.value : "",
            sizeOptionLabel: sizeOption.options.length ? sizeOption.options[sizeOption.selectedIndex].textContent : "",

            colorOption: colorOption.options.length ? colorOption.value : "",
            colorOptionLabel: colorOption.options.length ? colorOption.options[colorOption.selectedIndex].textContent : ""
        };

        addToCart(cartItem);

        const notice = document.createElement("div");
        notice.className = "cart-notice";
        notice.textContent = `${product.name} added to cart`;

        document.body.appendChild(notice);

        setTimeout(() => {
            notice.remove();
        }, 2500);
    });
}

const slug = getSlugFromUrl();
const product = findProduct(slug);

if (product && slug !== product.slug) {
    window.history.replaceState({}, "", `/products/${product.slug}`);
}

if (product) {
    setupProductPage(product);
} else {
    document.querySelector(".product-page .container").innerHTML = `
        <h2>Product not found</h2>
        <p>That item could not be found.</p>
    `;
}