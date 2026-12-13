document.addEventListener("DOMContentLoaded", function () {
    // 1. SAFE LOCAL FALLBACK IMAGE GENERATOR (Zero backticks)
    function createProductArt(label, bgHex, accentHex) {
        var svg =
            '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">' +
            '<rect width="600" height="600" fill="' + bgHex + '"/>' +
            '<circle cx="300" cy="260" r="130" fill="' + accentHex + '" opacity="0.28"/>' +
            '<path d="M190 220 C 250 160, 350 160, 410 210" stroke="' + accentHex + '" stroke-width="5" fill="none" stroke-linecap="round"/>' +
            '<text x="300" y="330" text-anchor="middle" font-family="Georgia, serif" font-size="28" fill="#252824">' + label + '</text>' +
            '<text x="300" y="365" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" letter-spacing="3" fill="#65745F">AURA CURATED</text>' +
            '</svg>';
        return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
    }

    // 2. PRODUCT DATA
    var products = [
        {
            id: 1,
            name: "Ceramic Pour-Over Coffee Dripper",
            category: "Home & Living",
            price: 28.00,
            rating: 4.9,
            reviews: 142,
            badge: "Bestseller",
            image:"https://avatars.mds.yandex.net/i?id=710dd14ddc2cada2dce831c416825a938fdad073-8981167-images-thumbs&n=13",
            description: "Hand-glazed speckled stoneware dripper designed for slow, balanced morning pour-over brewing."
        },
        {
            id: 2,
            name: "Botanical Sage & Oat Clay Mask",
            category: "Beauty & Care",
            price: 34.00,
            rating: 4.8,
            reviews: 96,
            badge: "New",
            image: "https://cosmetic-optom.ru/wa-data/public/shop/products/43/01/10143/images/36978/36978.970.jpg",
            description: "Gentle French green clay and colloidal oat mask to calm, clarify, and hydrate sensitive skin."
        },
        {
            id: 3,
            name: "Linen Hardcover Daily Journal",
            category: "Stationery",
            price: 24.00,
            rating: 4.9,
            reviews: 215,
            badge: "Popular",
            image: "https://avatars.mds.yandex.net/i?id=48003d1366b4020c0e18ccd5439ceb99194173c7-5877417-images-thumbs&n=13",
            description: "Lay-flat woven oatmeal linen notebook with 192 fountain-pen friendly ivory pages."
        },
        {
            id: 4,
            name: "Minimalist Brass & Leather Key Organizer",
            category: "Accessories",
            price: 32.00,
            rating: 4.7,
            reviews: 78,
            badge: "",
            image: "https://avatars.mds.yandex.net/i?id=e8643ffbd82381b8af8dac6a49b7680aad88eb7e-10234623-images-thumbs&n=13",
            description: "Vegetable-tanned tan leather sleeve with brushed solid brass hardware to keep keys silent and neat."
        },
        {
            id: 5,
            name: "Daily Cleanser",
            category: "Beauty & Care",
            price: 89.00,
            rating: 4.8,
            reviews: 64,
            badge: "Curator's Pick",
            image: "https://avatars.mds.yandex.net/get-mpic/20068891/2a0000019df27ec516e3ef75ce809ca8ebc8/orig",
            description: "Product for everyday delicate facial cleansing."
        },
        {
            id: 6,
            name: "Eucalyptus & Cedarwood Soy Candle",
            category: "Wellness",
            price: 26.00,
            rating: 4.9,
            reviews: 189,
            badge: "Bestseller",
            image: "https://i.pinimg.com/originals/29/a1/bc/29a1bc76d202cbe81e7e6201941c919b.jpg?nii=t",
            description: "Hand-poured 100% soy wax candle infused with calming eucalyptus leaf and Atlas cedar essential oils."
        },
        {
            id: 7,
            name: "Woven Cotton Throw Blanket",
            category: "Home & Living",
price: 58.00,
            rating: 4.8,
            reviews: 112,
            badge: "",
            image: "https://avatars.mds.yandex.net/i?id=ebbd663f29d106dca685143631f98759ca9074ce-9678040-images-thumbs&n=13",
            description: "Breathable organic waffle-weave cotton throw in soft sage and warm cream tones."
        },
        {
            id: 8,
            name: "Chamomile & Lavender Herbal Tea Tin",
            category: "Wellness",
            price: 19.00,
            rating: 4.9,
            reviews: 154,
            badge: "Organic",
            image: "https://avatars.mds.yandex.net/i?id=41f4e338bef6f136a7b80579247260e18792be11-4843317-images-thumbs&n=13",
            description: "Whole-flower Egyptian chamomile blended with French lavender buds for restful evenings."
        }
    ];

    // 3. SAFE STORAGE HELPERS
    function loadStorage(key, fallback) {
        try {
            var raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (err) {
            return fallback;
        }
    }

    function saveStorage(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (err) {}
    }

    // 4. APPLICATION STATE
    var activeCategory = "All Goods";
    var showWishlistOnly = false;
    var cart = loadStorage("aura_cart", []);
    var wishlist = loadStorage("aura_wishlist", []);
    var currentUser = loadStorage("aura_user", "");
    var orders = loadStorage("aura_orders", []);
    var discountPercent = 0;
    var appliedPromoCode = "";

    // 5. DOM REFERENCES
    var productGrid = document.getElementById("productGrid");
    var resultCount = document.getElementById("resultCount");
    var emptyMessage = document.getElementById("emptyMessage");
    var searchInput = document.getElementById("searchInput");
    var searchBtn = document.getElementById("searchBtn");
    var sortSelect = document.getElementById("sortSelect");
    var exploreBtn = document.getElementById("exploreBtn");

    var cartBtn = document.getElementById("cartBtn");
    var closeCartBtn = document.getElementById("closeCartBtn");
    var cartOverlay = document.getElementById("cartOverlay");
    var cartDrawer = document.getElementById("cartDrawer");
    var cartItemsContainer = document.getElementById("cartItems");
    var cartTotalEl = document.getElementById("cartTotal");
    var cartCountEl = document.getElementById("cartCount");
    var checkoutBtn = document.getElementById("checkoutBtn");

    var wishlistBtn = document.getElementById("wishlistBtn");
    var wishlistCountEl = document.getElementById("wishlistCount");

    var promoInput = document.getElementById("promoInput");
    var applyPromoBtn = document.getElementById("applyPromoBtn");
    var promoStatus = document.getElementById("promoStatus");
    var paymentMethodSelect = document.getElementById("paymentMethod");
    var ordersBtn = document.getElementById("ordersBtn");
    var ordersCountEl = document.getElementById("ordersCount");

    var catalogBtn = document.getElementById("catalogBtn");
    var catalogDropdown = document.getElementById("catalogDropdown");
    var closeCatalogBtn = document.getElementById("closeCatalogBtn");
    var catalogGrid = document.getElementById("catalogGrid");

    var modalOverlay = document.getElementById("modalOverlay");
    var quickViewModal = document.getElementById("quickViewModal");
    var closeQuickViewBtn = document.getElementById("closeQuickViewBtn");
    var quickViewContent = document.getElementById("quickViewContent");

    var infoModal = document.getElementById("infoModal");
    var closeInfoModalBtn = document.getElementById("closeInfoModalBtn");
    var infoModalContent = document.getElementById("infoModalContent");
    var signInBtn = document.getElementById("signInBtn");
    var toastContainer = document.getElementById("toastContainer");

    function persistAll() {
        saveStorage("aura_cart", cart);
        saveStorage("aura_wishlist", wishlist);
        saveStorage("aura_user", currentUser);
    }

    // 6. TOAST NOTIFICATIONS
    function showToast(message) {
        if (!toastContainer) return;
        var toast = document.createElement("div");
        toast.className = "toast-msg";
        toast.textContent = message;
        toastContainer.appendChild(toast);
        setTimeout(function () {
            toast.remove();
        }, 2500);
    }

    // 7. RENDER PRODUCT GRID
    function renderProducts() {
        if (!productGrid) return;
var query = searchInput ? searchInput.value.trim().toLowerCase() : "";
        var sortBy = sortSelect ? sortSelect.value : "featured";

        var filtered = products.filter(function (p) {
            var matchesCat = activeCategory === "All Goods" || p.category === activeCategory;
            var matchesWish = !showWishlistOnly || wishlist.indexOf(p.id) !== -1;
            var matchesSearch =
                p.name.toLowerCase().indexOf(query) !== -1 ||
                p.category.toLowerCase().indexOf(query) !== -1;
            return matchesCat && matchesWish && matchesSearch;
        });

        if (sortBy === "low-high") {
            filtered.sort(function (a, b) { return a.price - b.price; });
        } else if (sortBy === "high-low") {
            filtered.sort(function (a, b) { return b.price - a.price; });
        } else if (sortBy === "rating") {
            filtered.sort(function (a, b) { return b.rating - a.rating; });
        }

        if (resultCount) {
            resultCount.textContent = filtered.length === 1
                ? "1 product found"
                : filtered.length + " products found";
        }

        if (filtered.length === 0) {
            productGrid.innerHTML = "";
            if (emptyMessage) emptyMessage.hidden = false;
            return;
        }

        if (emptyMessage) emptyMessage.hidden = true;

        productGrid.innerHTML = filtered.map(function (product) {
            var isWished = wishlist.indexOf(product.id) !== -1;
            var badgeHtml = product.badge ? '<span class="product-badge">' + product.badge + '</span>' : "";
            var heartClass = isWished ? "wishlist-heart-btn active" : "wishlist-heart-btn";
            var heartIcon = isWished ? "♥" : "♡";

            return (
                '<article class="product-card" data-id="' + product.id + '">' +
                    '<div class="product-img">' +
                        badgeHtml +
                        '<button type="button" class="' + heartClass + '" data-action="wishlist" data-id="' + product.id + '" aria-label="Save to wishlist">' +
                            heartIcon +
                        '</button>' +
                        '<img src="' + product.image + '" alt="' + product.name + '" data-action="quickview" data-id="' + product.id + '">' +
                    '</div>' +
                    '<div class="product-info">' +
                        '<p class="product-category">' + product.category + '</p>' +
                        '<h3 class="product-title" data-action="quickview" data-id="' + product.id + '">' + product.name + '</h3>' +
                        '<p class="product-rating">★ ' + product.rating.toFixed(1) + ' (' + product.reviews + ')</p>' +
                        '<div class="product-footer">' +
                            '<span class="product-price">$' + product.price.toFixed(2) + '</span>' +
                            '<button type="button" class="add-cart-btn" data-action="add-cart" data-id="' + product.id + '">+ Add</button>' +
                        '</div>' +
                    '</div>' +
                '</article>'
            );
        }).join("");
    }

    if (productGrid) {
        productGrid.addEventListener("click", function (e) {
            var target = e.target.closest("[data-action]");
            if (!target) return;

            var action = target.getAttribute("data-action");
            var id = Number(target.getAttribute("data-id"));

            if (action === "add-cart") {
                addToCart(id);
            } else if (action === "wishlist") {
                toggleWishlist(id);
            } else if (action === "quickview") {
                openQuickView(id);
            }
        });
    }

    // 8. CATEGORY TABS
    document.querySelectorAll(".cat-link").forEach(function (btn) {
        btn.addEventListener("click", function () {
            showWishlistOnly = false;
            if (wishlistBtn) wishlistBtn.classList.remove("active-wishlist");
document.querySelectorAll(".cat-link").forEach(function (b) {
                b.classList.remove("active");
            });
            btn.classList.add("active");
            activeCategory = btn.getAttribute("data-category") || "All Goods";
            renderProducts();
        });
    });

    // 9. CATALOG DROPDOWN
    function buildCatalogMenu() {
        if (!catalogGrid) return;
        var categories = [
            "All Goods",
            "Home & Living",
            "Beauty & Care",
            "Stationery",
            "Accessories",
            "Tech & Audio",
            "Wellness"
        ];

        catalogGrid.innerHTML = categories.map(function (cat) {
            var count = cat === "All Goods"
                ? products.length
                : products.filter(function (p) { return p.category === cat; }).length;
            return (
                '<button type="button" class="catalog-item-btn" data-cat="' + cat + '">' +
                    '<span>' + cat + '</span>' +
                    '<span class="catalog-count">' + count + '</span>' +
                '</button>'
            );
        }).join("");

        catalogGrid.addEventListener("click", function (e) {
            var btn = e.target.closest(".catalog-item-btn");
            if (!btn) return;

            var selectedCat = btn.getAttribute("data-cat");
            activeCategory = selectedCat;
            showWishlistOnly = false;
            if (wishlistBtn) wishlistBtn.classList.remove("active-wishlist");

            document.querySelectorAll(".cat-link").forEach(function (b) {
                b.classList.toggle("active", b.getAttribute("data-category") === selectedCat);
            });

            if (catalogDropdown) catalogDropdown.classList.remove("open");
            renderProducts();
            var shopEl = document.getElementById("shop");
            if (shopEl) shopEl.scrollIntoView({ behavior: "smooth" });
        });
    }

    if (catalogBtn) {
        catalogBtn.addEventListener("click", function () {
            if (catalogDropdown) catalogDropdown.classList.toggle("open");
        });
    }
    if (closeCatalogBtn) {
        closeCatalogBtn.addEventListener("click", function () {
            if (catalogDropdown) catalogDropdown.classList.remove("open");
        });
    }

    // 10. SEARCH, SORT & HERO SCROLL
    if (searchInput) {
        searchInput.addEventListener("input", renderProducts);
    }
    if (searchBtn) {
        searchBtn.addEventListener("click", function () {
            renderProducts();
            var shopEl = document.getElementById("shop");
            if (shopEl) shopEl.scrollIntoView({ behavior: "smooth" });
        });
    }
    if (sortSelect) {
        sortSelect.addEventListener("change", renderProducts);
    }
    if (exploreBtn) {
        exploreBtn.addEventListener("click", function () {
            var shopEl = document.getElementById("shop");
            if (shopEl) shopEl.scrollIntoView({ behavior: "smooth" });
        });
    }

    // 11. WISHLIST LOGIC
    function updateWishlistUI() {
        if (wishlistCountEl) {
            wishlistCountEl.textContent = String(wishlist.length);
        }
    }

    function toggleWishlist(id) {
        var idx = wishlist.indexOf(id);
        if (idx === -1) {
            wishlist.push(id);
            showToast("Saved to your Wishlist");
        } else {
            wishlist.splice(idx, 1);
            showToast("Removed from Wishlist");
        }
        persistAll();
        updateWishlistUI();
        renderProducts();
    }

    if (wishlistBtn) {
        wishlistBtn.addEventListener("click", function () {
            showWishlistOnly = !showWishlistOnly;
            wishlistBtn.classList.toggle("active-wishlist", showWishlistOnly);
            renderProducts();
            var shopEl = document.getElementById("shop");
            if (shopEl) shopEl.scrollIntoView({ behavior: "smooth" });
        });
    } 
    // 12. CART DRAWER LOGIC
    function openCart() {
        if (cartOverlay) cartOverlay.classList.add("open");
        if (cartDrawer) cartDrawer.classList.add("open");
    }

    function closeCart() {
        if (cartOverlay) cartOverlay.classList.remove("open");
        if (cartDrawer) cartDrawer.classList.remove("open");
    }

    if (cartBtn) cartBtn.addEventListener("click", openCart);
    if (closeCartBtn) closeCartBtn.addEventListener("click", closeCart);
    if (cartOverlay) cartOverlay.addEventListener("click", closeCart);

    function addToCart(id) {
        var product = products.find(function (p) { return p.id === id; });
        if (!product) return;

        var existing = cart.find(function (item) { return item.id === id; });
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }

        persistAll();
        updateCartUI();
        showToast("Added " + product.name + " to cart");
    }

    if (applyPromoBtn) {
        applyPromoBtn.addEventListener("click", function () {
            var code = promoInput ? promoInput.value.trim().toUpperCase() : "";
            if (code === "AURA10") {
                discountPercent = 10;
                appliedPromoCode = "AURA10";
                if (promoStatus) promoStatus.textContent = "✓ AURA10 applied (10% off)";
                showToast("10% discount applied!");
            } else if (code === "AURA20") {
                discountPercent = 20;
                appliedPromoCode = "AURA20";
                if (promoStatus) promoStatus.textContent = "✓ AURA20 applied (20% off)";
                showToast("20% discount applied!");
            } else {
                discountPercent = 0;
                appliedPromoCode = "";
                if (promoStatus) promoStatus.textContent = "Invalid code. Try AURA10 or AURA20.";
            }
            updateCartUI();
        });
    }

    function updateCartUI() {
        var totalItems = cart.reduce(function (sum, item) { return sum + item.quantity; }, 0);
        if (cartCountEl) cartCountEl.textContent = String(totalItems);

        if (!cartItemsContainer || !cartTotalEl) return;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart-text">Your cart is currently empty.</p>';
            cartTotalEl.textContent = "$0.00";
            return;
        }

        var totalCost = 0;
        cartItemsContainer.innerHTML = cart.map(function (item) {
            totalCost += item.price * item.quantity;
            return (
                '<div class="cart-item">' +
                    '<img src="' + item.image + '" alt="' + item.name + '">' +
                    '<div class="cart-item-details">' +
                        '<div class="cart-item-title">' + item.name + '</div>' +
                        '<div class="cart-item-price">$' + (item.price * item.quantity).toFixed(2) + '</div>' +
                        '<div class="cart-qty-controls">' +
                            '<button type="button" class="qty-btn" data-cart-action="dec" data-id="' + item.id + '">-</button>' +
                            '<span>' + item.quantity + '</span>' +
                            '<button type="button" class="qty-btn" data-cart-action="inc" data-id="' + item.id + '">+</button>' +
                        '</div>' +
                    '</div>' +
                    '<button type="button" class="remove-item-btn" data-cart-action="remove" data-id="' + item.id + '">Remove</button>' +
                '</div>'
            );
        }).join("");

    var finalTotal = totalCost - (totalCost * (discountPercent / 100));
        cartTotalEl.textContent = discountPercent > 0
            ? "$" + finalTotal.toFixed(2) + " (-" + discountPercent + "%)"
            : "$" + finalTotal.toFixed(2);    
    }

    if (cartItemsContainer) {
        cartItemsContainer.addEventListener("click", function (e) {
            var btn = e.target.closest("[data-cart-action]");
            if (!btn) return;

            var action = btn.getAttribute("data-cart-action");
            var id = Number(btn.getAttribute("data-id"));
            var item = cart.find(function (i) { return i.id === id; });

            if (action === "inc" && item) {
                item.quantity += 1;
            } else if (action === "dec" && item) {
                item.quantity -= 1;
                if (item.quantity <= 0) {
                    cart = cart.filter(function (i) { return i.id !== id; });
                }
            } else if (action === "remove") {
                cart = cart.filter(function (i) { return i.id !== id; });
            }

            persistAll();
            updateCartUI();
        });
    }

    // 13. MODALS (QUICK VIEW, CHECKOUT, SIGN IN)
    function closeAllModals() {
        if (modalOverlay) modalOverlay.classList.remove("open");
        if (quickViewModal) quickViewModal.classList.remove("open");
        if (infoModal) infoModal.classList.remove("open");
    }
if (modalOverlay) modalOverlay.addEventListener("click", closeAllModals);
if (closeQuickViewBtn) closeQuickViewBtn.addEventListener("click", closeAllModals);
if (closeInfoModalBtn) closeInfoModalBtn.addEventListener("click", closeAllModals);

    function openQuickView(id) {
        var p = products.find(function (item) { return item.id === id; });
        if (!p || !quickViewContent) return;

        quickViewContent.innerHTML =
            '<div class="quickview-img">' +
                '<img src="' + p.image + '" alt="' + p.name + '">' +
            '</div>' +
            '<div class="quickview-details">' +
                '<div class="quickview-category">' + p.category + '</div>' +
                '<h2 class="quickview-title">' + p.name + '</h2>' +
                '<div class="quickview-rating">★ ' + p.rating.toFixed(1) + ' (' + p.reviews + ' verified reviews)</div>' +
                '<p class="quickview-desc">' + p.description + '</p>' +
                '<div class="quickview-price">$' + p.price.toFixed(2) + '</div>' +
                '<div class="quickview-actions">' +
                    '<button type="button" class="checkout-btn" id="quickAddBtn">Add to Cart</button>' +
                '</div>' +
            '</div>';

        var quickAddBtn = document.getElementById("quickAddBtn");
        if (quickAddBtn) {
            quickAddBtn.addEventListener("click", function () {
                addToCart(p.id);
                closeAllModals();
            });
        }

        if (modalOverlay) modalOverlay.classList.add("open");
        if (quickViewModal) quickViewModal.classList.add("open");
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", function () {
            if (cart.length === 0) {
                showToast("Your cart is empty");
                return;
            }

            var subtotal = cart.reduce(function (sum, item) { return sum + item.price * item.quantity; }, 0);
            var discountAmount = subtotal * (discountPercent / 100);
            var finalTotal = subtotal - discountAmount;
            var chosenPayment = paymentMethodSelect
                ? paymentMethodSelect.value
                : "After Delivery (Cash / Terminal)";
            var orderNumber = "AUR-" + Math.floor(100000 + Math.random() * 900000);

            var orderedItemsCopy = cart.map(function (item) {
                return {
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    quantity: item.quantity
                };
            });

            orders.unshift({
                orderNumber: orderNumber,
                items: orderedItemsCopy,
                totalPaid: finalTotal,
                paymentMethod: chosenPayment,
                date: new Date().toLocaleDateString(),
                createdAt: Date.now()
            });
            saveStorage("aura_orders", orders);

            if (infoModalContent) {
                var summaryListHtml = orderedItemsCopy.map(function (it) {
                    return (
                        '<div class="receipt-row">' +
                            '<span>' + it.quantity + '× ' + it.name + '</span>' +
                            '<span>$' + (it.price * it.quantity).toFixed(2) + '</span>' +
                        '</div>'
                    );
                }).join("");

                infoModalContent.innerHTML =
                    '<div class="quickview-category">ORDER CONFIRMED</div>' +
                    '<h2 style="margin-bottom: 6px;">Thank you for your order!</h2>' +
                    '<span class="status-badge status-collecting" style="margin-bottom: 10px;">📦 Collecting • Yig\'ilmoqda</span>' +
                    '<div class="receipt-summary">' +
                        '<div class="receipt-row"><span>Order ID:</span><strong>' + orderNumber + '</strong></div>' +
                        '<div class="receipt-row"><span>Payment:</span><span>' + chosenPayment + '</span></div>' +
                        (appliedPromoCode ? '<div class="receipt-row"><span>Promo (' + appliedPromoCode + '):</span><span>-$' + discountAmount.toFixed(2) + '</span></div>' : '') +
                        '<div style="border-top: 1px dashed #E6E2DC; margin: 8px 0; padding-top: 6px;">' + summaryListHtml + '</div>' +
                        '<div class="receipt-row" style="border-top: 1px solid #E6E2DC; margin-top: 8px; padding-top: 8px;">' +
                            '<strong>Total:</strong><strong>$' + finalTotal.toFixed(2) + '</strong>' +
                        '</div>' +
                    '</div>' +
                    '<button type="button" class="checkout-btn" id="viewOrdersAfterCheckoutBtn">View My Orders</button>';

                var viewOrdersBtn = document.getElementById("viewOrdersAfterCheckoutBtn");
                if (viewOrdersBtn) {
                    viewOrdersBtn.addEventListener("click", openOrdersModal);
                }
            }

            cart = [];
            discountPercent = 0;
            appliedPromoCode = "";
            if (promoInput) promoInput.value = "";
            if (promoStatus) promoStatus.textContent = "";

            saveStorage("aura_cart", cart);
            updateCartUI();
            updateOrdersUI();
            closeCart();

            if (modalOverlay) modalOverlay.classList.add("open");
            if (infoModal) infoModal.classList.add("open");
        });
    }
    
    // 15. SIGN-IN MODAL
    function updateSignInUI() {
        if (!signInBtn) return;
        signInBtn.textContent = currentUser ? "👤 " + currentUser : "👤 Sign in";
    }

    if (signInBtn) {
        signInBtn.addEventListener("click", function () {
            if (!infoModalContent) return;
if (currentUser) {
                infoModalContent.innerHTML =
                    '<div class="quickview-category">ACCOUNT</div>' +
                    '<h2 style="margin-bottom: 8px;">Welcome back, ' + currentUser + '</h2>' +
                    '<p style="font-size: 14px; color: #6E7175; margin-bottom: 18px;">You are signed in to AurA Marketplace.</p>' +
                    '<button type="button" class="checkout-btn" id="signOutBtn">Sign Out</button>';

                var signOutBtn = document.getElementById("signOutBtn");
                if (signOutBtn) {
                    signOutBtn.addEventListener("click", function () {
                        currentUser = "";
                        persistAll();
                        updateSignInUI();
                        closeAllModals();
                        showToast("Signed out");
                    });
                }
            } else {
                infoModalContent.innerHTML =
                    '<div class="quickview-category">WELCOME TO AURA</div>' +
                    '<h2 style="margin-bottom: 6px;">Sign in to your account</h2>' +
                    '<p style="font-size: 14px; color: #6E7175;">Enter your name to personalize your shopping experience.</p>' +
                    '<form class="modal-form" id="signInForm">' +
                        '<input type="text" class="modal-input" id="userNameInput" placeholder="Your first name" required>' +
                        '<input type="email" class="modal-input" placeholder="Email address" required>' +
                        '<button type="submit" class="checkout-btn">Sign In</button>' +
                    '</form>';

                var signInForm = document.getElementById("signInForm");
                if (signInForm) {
                    signInForm.addEventListener("submit", function (e) {
                        e.preventDefault();
                        var input = document.getElementById("userNameInput");
                        var nameVal = input ? input.value.trim() : "";
                        if (nameVal) {
                            currentUser = nameVal;
                            persistAll();
                            updateSignInUI();
                            closeAllModals();
                            showToast("Welcome to AurA, " + currentUser + "!");
                        }
                    });
                }
            }

            if (modalOverlay) modalOverlay.classList.add("open");
            if (infoModal) infoModal.classList.add("open");
        });
    }

    // 16. INITIALIZE EVERYTHING
    buildCatalogMenu();
    updateWishlistUI();
    updateCartUI();
    updateSignInUI();

    function updateOrdersUI() {
        if (ordersCountEl) ordersCountEl.textContent = String(orders.length);
    }

function openOrdersModal() {
        if (!infoModalContent) return;

        if (orders.length === 0) {
            infoModalContent.innerHTML =
                '<div class="quickview-category">MY ORDERS</div>' +
                '<h2 style="margin-bottom: 8px;">No orders yet</h2>' +
                '<p style="font-size: 14px; color: #6E7175; margin-bottom: 18px;">Once you place an order, you can view your items and live delivery status here.</p>' +
                '<button type="button" class="checkout-btn" id="emptyOrdersBtn">Start Shopping</button>';
            var emptyBtn = document.getElementById("emptyOrdersBtn");
            if (emptyBtn) emptyBtn.addEventListener("click", closeAllModals);
        } else {
            var cardsHtml = orders.map(function (ord, index) {
                var elapsedMinutes = (Date.now() - ord.createdAt) / 60000;
                var isCancelled = ord.status === "cancelled";
                var isDelivering = !isCancelled && elapsedMinutes >= 1;

                var statusLabel = "📦 Collecting (Yig'ilmoqda)";
                var statusClass = "status-badge status-collecting";

                if (isCancelled) {
                    statusLabel = "✕ Cancelled (Bekor qilindi)";
                    statusClass = "status-badge status-cancelled";
                } else if (isDelivering) {
                    statusLabel = "🚚 Yetkazib berilmoqda (Delivering)";
                    statusClass = "status-badge status-delivering";
                }

                var itemsHtml = ord.items.map(function (it) {
                    return (
                        '<div class="order-item-line">' +
                            '<span>' + it.quantity + '× ' + it.name + '</span>' +
                            '<span>$' + (it.price * it.quantity).toFixed(2) + '</span>' +
                        '</div>'
                    );
                }).join("");

                var cancelSectionHtml = !isCancelled
                    ? '<div class="order-cancel-row">' +
                          '<button type="button" class="cancel-order-btn" data-cancel-index="' + index + '">Orderni bekor qilish / Cancel Order</button>' +
                      '</div>'
                    : '';

                return (
                    '<div class="order-card">' +
                        '<div class="order-card-top">' +
                            '<strong>' + ord.orderNumber + '</strong>' +
                            '<span class="' + statusClass + '">' + statusLabel + '</span>' +
                        '</div>' +
                        '<div style="font-size: 12px; color: #6E7175;">Payment: ' + ord.paymentMethod + '</div>' +
                        '<div class="order-items-list">' + itemsHtml + '</div>' +
                        '<div style="display: flex; justify-content: space-between; align-items: center;">' +
                            '<span>Date: ' + ord.date + '</span>' +
                            '<strong>Total: $' + ord.totalPaid.toFixed(2) + '</strong>' +
                        '</div>' +
                        cancelSectionHtml +
                    '</div>'
                );
            }).join("");

            infoModalContent.innerHTML =
                '<div class="quickview-category">MY ORDERS</div>' +
                '<h2 style="margin-bottom: 4px;">Your Ordered Items</h2>' +
                '<p style="font-size: 13px; color: #6E7175;">Live status updates from Collecting to Yetkazib berilmoqda.</p>' +
                '<div class="orders-list" id="ordersListContainer">' + cardsHtml + '</div>';

            var ordersListContainer = document.getElementById("ordersListContainer");
            if (ordersListContainer) {
                ordersListContainer.addEventListener("click", function (e) {
                    var cancelBtn = e.target.closest("[data-cancel-index]");
                    if (!cancelBtn) return;
    var idx = Number(cancelBtn.getAttribute("data-cancel-index"));
                    if (orders[idx]) {
                        orders[idx].status = "cancelled";
                        saveStorage("aura_orders", orders);
                        showToast("Buyurtma bekor qilindi • Order cancelled");
                        openOrdersModal();
                    }
                });
            }
        }

        if (modalOverlay) modalOverlay.classList.add("open");
        if (infoModal) infoModal.classList.add("open");
    }                

    if (ordersBtn) {
        ordersBtn.addEventListener("click", openOrdersModal);
    }

    updateOrdersUI();

    renderProducts();
});            

