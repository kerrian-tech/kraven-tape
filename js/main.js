
document.querySelectorAll(".faq-question").forEach(button => {
    button.addEventListener("click", () => {
        const answer = button.nextElementSibling;
        answer.style.display =
            answer.style.display === "block" ? "none" : "block";
    });
});


document.addEventListener("DOMContentLoaded", function() {
    // Detect all dropdown buttons
    const dropdowns = document.querySelectorAll('.dropbtn');

    dropdowns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault(); // Prevent the default link jump
            const dropdownContent = this.nextElementSibling;

            // Toggle current dropdown
            dropdownContent.style.display = (dropdownContent.style.display === 'flex') ? 'none' : 'flex';
        });
    });

    // Optional: close dropdown if clicked outside
    document.addEventListener('click', function(e) {
        dropdowns.forEach(btn => {
            const dropdownContent = btn.nextElementSibling;
            if (!btn.contains(e.target) && !dropdownContent.contains(e.target)) {
                dropdownContent.style.display = 'none';
            }
        });
    });
});


document.querySelectorAll('.about-slideshow').forEach(slideshow => {

    let slides = slideshow.querySelectorAll('.slide');
    let index = 0;

    const showSlide = i => {
        slides.forEach(s => s.classList.remove('active'));
        slides[i].classList.add('active');
    };

    slideshow.querySelector('.slide-next').onclick = () => {
        index = (index + 1) % slides.length;
        showSlide(index);
    };

    slideshow.querySelector('.slide-prev').onclick = () => {
        index = (index - 1 + slides.length) % slides.length;
        showSlide(index);
    };

});


//Cart tape trick
function updateCartUI() {
    let cart = localStorage.getItem("kravenCart");
    let count = 0;

    if (cart) {
        cart = JSON.parse(cart);
        count = cart.reduce((total, item) => {
            return total + (Number(item.quantity) || 1);
        }, 0);
    }

    const tapeWord = document.getElementById("tape-word");
    const cartIcon = document.getElementById("cart-icon");
    const cartCount = document.getElementById("cart-count");

    if (count > 0) {
        if (tapeWord) tapeWord.style.display = "none";

        if (cartIcon) {
            cartIcon.style.display = "inline-flex";
            cartIcon.style.alignItems = "center";
            cartIcon.style.gap = "6px";
            cartIcon.onclick = function () {
                window.location.href = "/cart.html";
            };
        }

        if (cartCount) {
            cartCount.textContent = count;
        }
    } else {
        if (tapeWord) tapeWord.style.display = "inline";
        if (cartIcon) cartIcon.style.display = "none";
        if (cartCount) cartCount.textContent = "0";
    }
}

document.addEventListener("DOMContentLoaded", updateCartUI);