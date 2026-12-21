
console.log("MINIMA JavaScript is connected!");

// MINIMA product collection
const products = [
    {
        name: "Classic Shirt",
        price: 1200,
        category: "Men's Wear",
        image: "https://www.roberttalbottofficial.com/cdn/shop/files/222-230-500_WHITE_ROBERT_FRONT2_2aaac0e8-be73-4769-838b-9b012118b1e4.jpg?v=1757690652&width=800"
    },
    {
    name: "Polo T-Shirt",
    price: 899,
    category: "Casual Wear",
   image: "https://images.unsplash.com/photo-1622622016645-7b7065e7c129?auto=format&fit=crop&fm=jpg&q=80&w=1000"
    },
    {
        name: "Denim Jeans",
        price: 1599,
        category: "Bottom Wear",
        image: "https://opis-cdn.tinkoffjournal.ru/mercury/32-where-to-buy-jeans.png"
    },
    {
        name: "Oversized Hoodie",
        price: 1499,
        category: "Winter Wear",
        image: "https://www.daxuen.com/cdn/shop/files/6_362b053d-8776-4462-8dfe-6222508f5940.jpg?v=1722185251&width=1090"
    }
];

// Display products
const productList = document.getElementById("product-list");

if (productList) {
    productList.innerHTML = "";

    products.forEach(function (product) {
        const card = document.createElement("div");
        card.classList.add("product-card");

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <h3>${product.name}</h3>
            <p class="product-category">${product.category}</p>
            <div class="product-pricing">
                <span class="original-price">₹${product.price}</span>
                <span class="discounted-price">₹${product.price - 100}</span>
            </div>
            <button class="add-to-cart" data-name="${product.name}">Add to Cart</button>
        `;

        productList.appendChild(card);
    });
}


// Shopping Cart
const cart = [];

const cartCountElement = document.getElementById("cart-count");
const cartItemsElement = document.getElementById("cart-items");
const addToCartButtons = document.querySelectorAll(".add-to-cart");

// Display cart items
function displayCart() {

    if (cartCountElement) {
        cartCountElement.textContent = cart.length;
    }

    if (cartItemsElement) {

        cartItemsElement.innerHTML = `
            <h3>Your Cart</h3>

            ${cart.length === 0
                ? "<p>Your cart is empty.</p>"
                : cart.map(function (item, index) {
                    return `
                        <div class="cart-item">
                            <span>${item}</span>
                            <button class="remove-item" data-index="${index}">
                                Remove
                            </button>
                        </div>
                    `;
                }).join("")
            }
        `;
    }
}

// Add products to cart
addToCartButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const selectedProduct = button.dataset.name;

        cart.push(selectedProduct);

        displayCart();

    });

});

// Remove products from cart
if (cartItemsElement) {

    cartItemsElement.addEventListener("click", function (event) {

        if (event.target.classList.contains("remove-item")) {

            const index = Number(event.target.dataset.index);

            cart.splice(index, 1);

            displayCart();

        }

    });

}

// Initial cart display
displayCart();

// Mobile navigation
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");
        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });
}

// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        const feedback = document.getElementById("form-feedback");

        if (name === "" || email === "" || message === "") {
            feedback.textContent = "Please fill in all the fields.";
            feedback.style.color = "red";
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            feedback.textContent = "Please enter a valid email address.";
            feedback.style.color = "red";
            return;
        }

        if (message.length < 10) {
            feedback.textContent = "Your message must contain at least 10 characters.";
            feedback.style.color = "red";
            return;
        }

        feedback.textContent = "Thank you! Your message has been submitted successfully.";
        feedback.style.color = "green";

        contactForm.reset();

    });

}
// DARK MODE + LOCAL STORAGE

const themeToggle = document.getElementById("theme-toggle");

// Apply saved theme when page loads
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    if (themeToggle) {
        themeToggle.textContent = "☀️";
    }
}

// Toggle theme on button click
if (themeToggle) {
    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("theme", "dark");
            themeToggle.textContent = "☀️";
        } else {
            localStorage.setItem("theme", "light");
            themeToggle.textContent = "🌙";
        }

    });
}


// DAY 7 - FETCH AND DISPLAY API PRODUCTS


async function loadAPIProducts() {

    const status = document.getElementById("api-status");
    const productsContainer = document.getElementById("api-products");

    if (!status || !productsContainer) return;

    try {

        status.textContent = "Loading products...";
        productsContainer.innerHTML = "";

        // Fetch data and maintain loading state for 1 second
        const [result] = await Promise.all([
            fetch("https://dummyjson.com/products?limit=6")
                .then(response => ({ response }))
                .catch(error => ({ error })),

            new Promise(resolve => setTimeout(resolve, 1000))
        ]);

        if (result.error) {
            throw result.error;
        }

        const response = result.response;

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        data.products.forEach(function(product) {

            const card = document.createElement("div");
            card.classList.add("api-product-card");

            card.innerHTML = `
                <img src="${product.thumbnail}"
                     alt="${product.title}"
                     class="api-product-image">

                <div class="api-product-info">
                    <h3>${product.title}</h3>
                    <p>${product.description}</p>
                    <strong>₹${product.price}</strong>
                </div>
            `;

            productsContainer.appendChild(card);

        });

        status.textContent = "Products loaded successfully!";

    } catch (error) {

        status.innerHTML = `
            <p>Unable to load products.</p>
            <button id="retry-button" type="button">Try Again</button>
        `;

        document.getElementById("retry-button").addEventListener("click", function() {
            loadAPIProducts();
        });

        console.log("API Error:", error);

    }
}

loadAPIProducts();
