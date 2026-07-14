// ==========================================================================
// Catalog Data
// ==========================================================================
const products = {
    "pc-hds": [
        { id: "pc-500gb", capacity: "500GB", type: "HD Desktop", brands: "Seagate, Hitachi, Samsung, Western Digital (WD), Toshiba", price: 15, alertPrice: 5 },
        { id: "pc-1tb", capacity: "1TB", type: "HD Desktop", brands: "Seagate, Hitachi, Western Digital (WD), Toshiba", price: 70, alertPrice: 10 },
        { id: "pc-2tb", capacity: "2TB", type: "HD Desktop", brands: "Seagate, Hitachi, Western Digital (WD), Toshiba", price: 100, alertPrice: 15 },
        { id: "pc-3tb", capacity: "3TB", type: "HD Desktop", brands: "Seagate, Hitachi, Western Digital (WD), Toshiba", price: 170, alertPrice: 15 },
        { id: "pc-4tb", capacity: "4TB", type: "HD Desktop", brands: "Seagate, Hitachi, Western Digital (WD), Toshiba", price: 220, alertPrice: 20 },
        { id: "pc-6tb", capacity: "6TB", type: "HD Desktop", brands: "Seagate, Hitachi, Western Digital (WD), Toshiba", price: 300, alertPrice: 20 },
        { id: "pc-8tb", capacity: "8TB", type: "HD Desktop", brands: "Seagate, Hitachi, Western Digital (WD), Toshiba", price: 400, alertPrice: 20 },
        { id: "pc-10tb", capacity: "10TB", type: "HD Desktop", brands: "Seagate, Hitachi, Western Digital (WD), Toshiba", price: 500, alertPrice: 30 },
        { id: "pc-12tb", capacity: "12TB", type: "HD Desktop", brands: "Seagate, Hitachi, Western Digital (WD), Toshiba", price: 600, alertPrice: 30 },
        { id: "pc-16tb", capacity: "16TB", type: "HD Desktop", brands: "Seagate, Hitachi, Western Digital (WD), Toshiba", price: 800, alertPrice: 30 }
    ],
    "notebook-hds": [
        { id: "nb-500gb", capacity: "500GB", type: "HD Notebook", brands: "Todas as marcas - Incluindo Toshiba (Exceto WD Blue para alerta)", price: 15, alertPrice: 5 },
        { id: "nb-1tb", capacity: "1TB", type: "HD Notebook", brands: "Todas as marcas - Incluindo Toshiba (Exceto WD Blue para alerta)", price: 60, alertPrice: 10 },
        { id: "nb-2tb", capacity: "2TB", type: "HD Notebook", brands: "Todas as marcas - Incluindo Toshiba (Exceto WD Blue para alerta)", price: 60, alertPrice: 15 }
    ],
    "ssds": [
        { id: "ssd-240gb", capacity: "240GB", type: "SSD", brands: "SanDisk, WD Green, Kingston, ADATA", price: 40 },
        { id: "ssd-480gb", capacity: "480GB", type: "SSD", brands: "SanDisk, WD Green, Kingston, ADATA", price: 80 },
        { id: "ssd-960gb", capacity: "960GB", type: "SSD", brands: "SanDisk, WD Green, Kingston, ADATA", price: 150 }
    ]
};

// State Variable
let cart = [];
let activeTab = "pc-hds";

// WhatsApp Contact Numbers
const WHATSAPP_ERICK = "5549920014159";
const WHATSAPP_DANIEL = "5549988334201";

// ==========================================================================
// Initialization & Event Listeners
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    // Load cart from localStorage
    const savedCart = localStorage.getItem("hds_cart");
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
        } catch (e) {
            cart = [];
        }
    }

    // Render elements
    renderCatalog();
    renderCart();
    setupTabListeners();
    setupCartListeners();
});

// Setup Tab Switching
function setupTabListeners() {
    const tabButtons = document.querySelectorAll(".tab-btn");
    tabButtons.forEach(btn => {
        btn.addEventListener("click", (e) => {
            const tabId = btn.getAttribute("data-tab");
            
            // Toggle active classes
            tabButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            // Set state and render
            activeTab = tabId;
            renderCatalog();
        });
    });
}

// Setup Cart Button Actions
function setupCartListeners() {
    document.getElementById("clear-quote").addEventListener("click", clearCart);
    
    document.getElementById("send-to-erick").addEventListener("click", () => {
        sendToWhatsApp(WHATSAPP_ERICK, "Erick");
    });
    
    document.getElementById("send-to-daniel").addEventListener("click", () => {
        sendToWhatsApp(WHATSAPP_DANIEL, "Daniel");
    });
}

// ==========================================================================
// Render Catalog Function
// ==========================================================================
function renderCatalog() {
    const grid = document.getElementById("catalog-grid");
    grid.innerHTML = "";
    
    const items = products[activeTab] || [];
    
    items.forEach(product => {
        const hasAlert = product.alertPrice !== undefined;
        
        const card = document.createElement("div");
        card.className = "product-card";
        
        // Icon logic based on category
        let categoryIcon = "fa-solid fa-hard-drive";
        if (activeTab === "notebook-hds") {
            categoryIcon = "fa-solid fa-laptop-medical";
        }
        if (activeTab === "ssds") {
            categoryIcon = "fa-solid fa-microchip";
        }
        
        let displayType = product.type;
        if (product.type === "HD Desktop") displayType = "HD para Computador";
        if (product.type === "HD Notebook") displayType = "HD para Notebook";
        if (product.type === "SSD") displayType = "SSD SATA ou M.2 (NVMe)";

        // Split brands to render as individual pill badges
        const brandPills = product.brands.split(',').map(brand => 
            `<span class="brand-pill">${brand.trim()}</span>`
        ).join('');

        card.innerHTML = `
            <div class="card-header">
                <div class="capacity-text">${product.capacity}</div>
                <div class="hardware-type-label">
                    <i class="${categoryIcon}"></i> ${displayType}
                </div>
            </div>
            
            <div class="brands-title">Marcas Aceitas</div>
            <div class="brands-container">${brandPills}</div>
            
            ${hasAlert ? `
            <div class="alert-toggle-box">
                <div class="toggle-label">
                    <span class="toggle-title">Com Alerta?</span>
                    <span class="toggle-subtitle">(Saúde amarela/bad blocks)</span>
                </div>
                <label class="switch">
                    <input type="checkbox" id="toggle-${product.id}" onchange="togglePrice('${product.id}', ${product.price}, ${product.alertPrice})">
                    <span class="slider"></span>
                </label>
            </div>
            ` : ""}
            
            <div class="price-container">
                <div class="price-label">Pagamos</div>
                <div class="price-value" id="price-val-${product.id}">
                    R$ ${product.price.toFixed(2).replace(".", ",")}
                </div>
            </div>
            
            <button class="btn-add-item" onclick="addToCart('${product.id}')">
                <i class="fa-solid fa-plus"></i> Adicionar
            </button>
        `;
        
        grid.appendChild(card);
    });
}

// ==========================================================================
// Card Price Toggle Handling (Healthy vs Warning)
// ==========================================================================
window.togglePrice = function(productId, standardPrice, alertPrice) {
    const checkbox = document.getElementById(`toggle-${productId}`);
    const priceDisplay = document.getElementById(`price-val-${productId}`);
    
    if (checkbox.checked) {
        priceDisplay.innerHTML = `R$ ${alertPrice.toFixed(2).replace(".", ",")}`;
        priceDisplay.classList.add("alert-active");
    } else {
        priceDisplay.innerHTML = `R$ ${standardPrice.toFixed(2).replace(".", ",")}`;
        priceDisplay.classList.remove("alert-active");
    }
}

// ==========================================================================
// Cart System Functions
// ==========================================================================
window.addToCart = function(productId) {
    // Find the product in data
    let productData = null;
    let foundCategory = null;
    
    for (const cat in products) {
        const match = products[cat].find(p => p.id === productId);
        if (match) {
            productData = match;
            foundCategory = cat;
            break;
        }
    }
    
    if (!productData) return;
    
    // Check toggle status on UI
    const checkbox = document.getElementById(`toggle-${productId}`);
    const isAlert = checkbox ? checkbox.checked : false;
    
    // Check for notebook alert WD Blue exception
    if (isAlert && foundCategory === "notebook-hds") {
        // Just a friendly tip about WD Blue exclusion, will be shown in the message if they choose
    }
    
    const finalPrice = isAlert ? productData.alertPrice : productData.price;
    
    // Check if matching item is in cart
    const existingIndex = cart.findIndex(item => item.id === productId && item.isAlert === isAlert);
    
    if (existingIndex > -1) {
        cart[existingIndex].qty += 1;
    } else {
        cart.push({
            id: productId,
            capacity: productData.capacity,
            type: productData.type,
            isAlert: isAlert,
            price: finalPrice,
            qty: 1
        });
    }
    
    // Save, Render, Notify
    saveCart();
    renderCart();
    showToast(`${productData.type} ${productData.capacity} adicionado!`);
};

function renderCart() {
    const container = document.getElementById("quote-items-container");
    container.innerHTML = "";
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-quote">
                <i class="fa-solid fa-cart-arrow-down empty-icon"></i>
                <p>Sua lista está vazia.</p>
                <span>Clique em "+ Adicionar" nos itens ao lado para iniciar sua cotação.</span>
            </div>
        `;
        document.getElementById("quote-total").innerText = "R$ 0,00";
        return;
    }
    
    let total = 0;
    
    cart.forEach((item, idx) => {
        const itemTotal = item.price * item.qty;
        total += itemTotal;
        
        const cartElement = document.createElement("div");
        cartElement.className = "cart-item";
        
        cartElement.innerHTML = `
            <div class="cart-item-details">
                <span class="cart-item-title">${item.type} ${item.capacity}</span>
                <span class="cart-item-meta">
                    ${item.isAlert ? `<span class="alert-indicator"><i class="fa-solid fa-triangle-exclamation"></i> Com Alerta</span>` : '<span><i class="fa-solid fa-check"></i> Saudável</span>'}
                </span>
            </div>
            
            <div class="cart-item-controls">
                <div class="quantity-controls">
                    <button class="btn-qty" onclick="changeQuantity(${idx}, -1)">
                        <i class="fa-solid fa-minus"></i>
                    </button>
                    <span class="qty-val">${item.qty}</span>
                    <button class="btn-qty" onclick="changeQuantity(${idx}, 1)">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
                <span class="cart-item-price">R$ ${itemTotal.toFixed(2).replace(".", ",")}</span>
                <button class="btn-remove-cart" onclick="removeCartItem(${idx})" title="Remover item">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>
        `;
        
        container.appendChild(cartElement);
    });
    
    document.getElementById("quote-total").innerText = `R$ ${total.toFixed(2).replace(".", ",")}`;
}

window.changeQuantity = function(index, delta) {
    if (index < 0 || index >= cart.length) return;
    
    cart[index].qty += delta;
    
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    
    saveCart();
    renderCart();
};

window.removeCartItem = function(index) {
    if (index < 0 || index >= cart.length) return;
    cart.splice(index, 1);
    saveCart();
    renderCart();
};

function clearCart() {
    if (cart.length === 0) return;
    
    if (confirm("Deseja realmente limpar toda a sua lista de cotação?")) {
        cart = [];
        saveCart();
        renderCart();
        showToast("Cotação limpa!");
    }
}

function saveCart() {
    localStorage.setItem("hds_cart", JSON.stringify(cart));
}

// ==========================================================================
// Toast Notification
// ==========================================================================
function showToast(message) {
    const toast = document.getElementById("toast");
    toast.innerText = message;
    toast.classList.add("show");
    
    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

// ==========================================================================
// WhatsApp Messaging Engine
// ==========================================================================
function sendToWhatsApp(phone, buyerName) {
    let message = "";
    
    if (cart.length === 0) {
        // If cart is empty, send a generic request message
        message = `Olá ${buyerName}! Acessei o site da DiskPrice e gostaria de negociar a venda de algumas peças com você.`;
    } else {
        // Build itemized list
        let itemsList = "";
        let total = 0;
        
        cart.forEach(item => {
            const itemTotal = item.price * item.qty;
            total += itemTotal;
            const conditionStr = item.isAlert ? "Com Alerta" : "Saudável";
            
            // Alert warning details if applicable
            let exceptionDetail = "";
            if (item.isAlert && item.type === "HD Notebook" && item.capacity !== "240GB") {
                // Remind client about WD Blue exclusion
                exceptionDetail = " (Verificar se é WD Blue)";
            }
            
            itemsList += `• ${item.qty}x ${item.type} ${item.capacity} (${conditionStr})${exceptionDetail} — R$ ${item.price.toFixed(2).replace(".", ",")} un. (Subtotal: R$ ${itemTotal.toFixed(2).replace(".", ",")})\n`;
        });
        
        message = `Olá ${buyerName}! Tenho interesse em vender os seguintes itens conforme as cotações do site:\n\n${itemsList}\n*Total Estimado: R$ ${total.toFixed(2).replace(".", ",")}*\n\nPodemos fechar a negociação?`;
    }
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${phone}&text=${encodedMessage}`;
    
    window.open(whatsappUrl, "_blank");
}
