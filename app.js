// ==========================================================================
// DiskPrice — Buying Catalog & WhatsApp Business Engine (2026)
// ==========================================================================
const products = {
    "pc-hds": [
        { id: "pc-500gb", capacity: "500GB", type: "HD Desktop", brands: "Seagate, Hitachi, Samsung, WD, Toshiba", price: 15, alertPrice: 5 },
        { id: "pc-1tb", capacity: "1TB", type: "HD Desktop", brands: "Seagate, Hitachi, WD, Toshiba", price: 70, alertPrice: 10 },
        { id: "pc-2tb", capacity: "2TB", type: "HD Desktop", brands: "Seagate, Hitachi, WD, Toshiba", price: 100, alertPrice: 15 },
        { id: "pc-3tb", capacity: "3TB", type: "HD Desktop", brands: "Seagate, Hitachi, WD, Toshiba", price: 170, alertPrice: 15 },
        { id: "pc-4tb", capacity: "4TB", type: "HD Desktop", brands: "Seagate, Hitachi, WD, Toshiba", price: 220, alertPrice: 20 },
        { id: "pc-5tb", capacity: "5TB", type: "HD Desktop", brands: "Seagate, Hitachi, WD, Toshiba", price: 260, alertPrice: 20 },
        { id: "pc-6tb", capacity: "6TB", type: "HD Desktop", brands: "Seagate, Hitachi, WD, Toshiba", price: 300, alertPrice: 20 },
        { id: "pc-8tb", capacity: "8TB", type: "HD Desktop", brands: "Seagate, Hitachi, WD, Toshiba", price: 400, alertPrice: 20 },
        { id: "pc-10tb", capacity: "10TB", type: "HD Desktop", brands: "Seagate, Hitachi, WD, Toshiba", price: 500, alertPrice: 30 },
        { id: "pc-12tb", capacity: "12TB", type: "HD Desktop", brands: "Seagate, Hitachi, WD, Toshiba", price: 600, alertPrice: 30 },
        { id: "pc-16tb", capacity: "16TB", type: "HD Desktop", brands: "Seagate, Hitachi, WD, Toshiba", price: 800, alertPrice: 30 }
    ],
    "notebook-hds": [
        { id: "nb-500gb", capacity: "500GB", type: "HD Notebook", brands: "Todas as marcas (Exceto WD Blue p/ alerta)", price: 15, alertPrice: 5 },
        { id: "nb-1tb", capacity: "1TB", type: "HD Notebook", brands: "Todas as marcas (Exceto WD Blue p/ alerta)", price: 60, alertPrice: 10 },
        { id: "nb-2tb", capacity: "2TB", type: "HD Notebook", brands: "Todas as marcas (Exceto WD Blue p/ alerta)", price: 60, alertPrice: 15 }
    ],
    "ssds": [
        { id: "ssd-240gb", capacity: "240GB", type: "SSD", brands: "SanDisk, WD Green, Kingston, ADATA", price: 40 },
        { id: "ssd-480gb", capacity: "480GB", type: "SSD", brands: "SanDisk, WD Green, Kingston, ADATA", price: 80 },
        { id: "ssd-960gb", capacity: "960GB", type: "SSD", brands: "SanDisk, WD Green, Kingston, ADATA", price: 150 }
    ]
};

const WHATSAPP_BUSINESS = "5549988475867";
const WHATSAPP_ERICK = "5549920014159";
const WHATSAPP_DANIEL = "5549988334201";

let cart = [];
let activeTab = "pc-hds";

document.addEventListener("DOMContentLoaded", () => {
    try {
        const saved = localStorage.getItem("diskprice_cart_v2");
        if (saved) cart = JSON.parse(saved);
    } catch (_) {
        cart = [];
    }

    renderCatalog();
    renderCart();
    setupEvents();
});

function setupEvents() {
    // Tabs
    document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeTab = btn.getAttribute("data-tab");
            renderCatalog();
        });
    });

    // Mobile Nav
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
        navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));
    }

    // Quote Actions
    document.getElementById("clear-quote").addEventListener("click", clearCart);
    document.getElementById("send-to-business").addEventListener("click", () => sendToWhatsApp(WHATSAPP_BUSINESS, "equipe DiskPrice"));
    document.getElementById("send-to-erick").addEventListener("click", () => sendToWhatsApp(WHATSAPP_ERICK, "Erick"));
    document.getElementById("send-to-daniel").addEventListener("click", () => sendToWhatsApp(WHATSAPP_DANIEL, "Daniel"));

    // Mobile Quote Bar scroll to quote card
    const mqb = document.getElementById("mobile-quote-bar");
    if (mqb) {
        mqb.addEventListener("click", () => {
            document.getElementById("quote-sidebar").scrollIntoView({ behavior: "smooth", block: "start" });
        });
    }
}

function formatBRL(val) {
    return `R$ ${val.toFixed(2).replace(".", ",")}`;
}

function renderCatalog() {
    const grid = document.getElementById("catalog-grid");
    grid.innerHTML = "";

    const items = products[activeTab] || [];
    items.forEach(p => {
        const hasAlert = p.alertPrice !== undefined;
        const brandPills = p.brands.split(",").map(b => `<span class="brand-pill">${b.trim()}</span>`).join("");

        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <div>
                <div class="card-top">
                    <div class="capacity-text">${p.capacity}</div>
                    <span class="type-badge">${p.type}</span>
                </div>
                <div class="brands-container">${brandPills}</div>
                ${hasAlert ? `
                <div class="alert-toggle-box">
                    <div>
                        <span class="toggle-title">Com Alerta?</span>
                        <span class="toggle-subtitle">Saúde amarela / bad sectors</span>
                    </div>
                    <label class="switch">
                        <input type="checkbox" id="toggle-${p.id}" onchange="togglePrice('${p.id}', ${p.price}, ${p.alertPrice})">
                        <span class="slider"></span>
                    </label>
                </div>` : ""}
            </div>
            <div>
                <div class="price-row">
                    <span class="price-label">Pagamos</span>
                    <span class="price-value" id="price-val-${p.id}">${formatBRL(p.price)}</span>
                </div>
                <button class="btn-add-item" onclick="addToCart('${p.id}')">
                    <i class="fa-solid fa-plus"></i> Adicionar à Cotação
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

window.togglePrice = function (id, stdPrice, alertPrice) {
    const cb = document.getElementById(`toggle-${id}`);
    const el = document.getElementById(`price-val-${id}`);
    if (cb.checked) {
        el.textContent = formatBRL(alertPrice);
        el.classList.add("alert-active");
    } else {
        el.textContent = formatBRL(stdPrice);
        el.classList.remove("alert-active");
    }
};

window.addToCart = function (productId) {
    let product = null;
    for (const key in products) {
        const found = products[key].find(i => i.id === productId);
        if (found) { product = found; break; }
    }
    if (!product) return;

    const cb = document.getElementById(`toggle-${productId}`);
    const isAlert = cb ? cb.checked : false;
    const finalPrice = isAlert ? product.alertPrice : product.price;

    const idx = cart.findIndex(item => item.id === productId && item.isAlert === isAlert);
    if (idx > -1) {
        cart[idx].qty += 1;
    } else {
        cart.push({
            id: productId,
            capacity: product.capacity,
            type: product.type,
            isAlert,
            price: finalPrice,
            qty: 1
        });
    }

    saveCart();
    renderCart();
    showToast(`${product.type} ${product.capacity} adicionado!`);
};

function renderCart() {
    const container = document.getElementById("quote-items-container");
    const totalEl = document.getElementById("quote-total");
    const countLabel = document.getElementById("quote-count-label");
    const mqb = document.getElementById("mobile-quote-bar");
    const mqbCount = document.getElementById("mqb-count");
    const mqbTotal = document.getElementById("mqb-total");

    const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
    const totalPrice = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

    countLabel.textContent = `${totalQty} ${totalQty === 1 ? "item selecionado" : "itens selecionados"}`;
    totalEl.textContent = formatBRL(totalPrice);

    if (mqb) {
        mqbCount.textContent = `${totalQty} ${totalQty === 1 ? "item" : "itens"}`;
        mqbTotal.textContent = formatBRL(totalPrice);
        mqb.classList.toggle("visible", totalQty > 0);
    }

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-quote">
                <i class="fa-solid fa-hard-drive"></i>
                <p>Sua cotação está vazia</p>
                <span>Clique em "+ Adicionar à Cotação" nos itens ao lado para calcular quanto você recebe.</span>
            </div>
        `;
        return;
    }

    container.innerHTML = "";
    cart.forEach((item, idx) => {
        const sub = item.price * item.qty;
        const row = document.createElement("div");
        row.className = "cart-item";
        row.innerHTML = `
            <div>
                <span class="cart-item-title">${item.type} ${item.capacity}</span>
                <span class="cart-item-meta ${item.isAlert ? "is-alert" : ""}">
                    ${item.isAlert ? '<i class="fa-solid fa-triangle-exclamation"></i> Com Alerta' : '<i class="fa-solid fa-circle-check"></i> Saudável'}
                </span>
            </div>
            <div class="cart-controls">
                <div class="qty-box">
                    <button class="qty-btn" onclick="changeQuantity(${idx}, -1)"><i class="fa-solid fa-minus"></i></button>
                    <span class="qty-val">${item.qty}</span>
                    <button class="qty-btn" onclick="changeQuantity(${idx}, 1)"><i class="fa-solid fa-plus"></i></button>
                </div>
                <span class="cart-price">${formatBRL(sub)}</span>
                <button class="btn-del" onclick="removeCartItem(${idx})" title="Remover"><i class="fa-solid fa-xmark"></i></button>
            </div>
        `;
        container.appendChild(row);
    });
}

window.changeQuantity = function (idx, delta) {
    if (!cart[idx]) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    saveCart();
    renderCart();
};

window.removeCartItem = function (idx) {
    cart.splice(idx, 1);
    saveCart();
    renderCart();
};

function clearCart() {
    if (cart.length === 0) return;
    if (confirm("Limpar todos os itens da sua cotação?")) {
        cart = [];
        saveCart();
        renderCart();
        showToast("Cotação limpa!");
    }
}

function saveCart() {
    localStorage.setItem("diskprice_cart_v2", JSON.stringify(cart));
}

function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => t.classList.remove("show"), 2400);
}

function sendToWhatsApp(phone, targetName) {
    const city = (document.getElementById("client-city")?.value || "").trim();
    const cityLine = city ? `\n📍 Cidade: *${city}*` : "";
    let msg = "";

    if (cart.length === 0) {
        msg = `Olá ${targetName}! Vim pelo site da DiskPrice e quero negociar a venda de HDs/SSDs.${cityLine}`;
    } else {
        let list = "";
        let total = 0;
        cart.forEach(item => {
            const sub = item.price * item.qty;
            total += sub;
            const cond = item.isAlert ? "Com Alerta" : "Saudável";
            const note = (item.isAlert && item.type === "HD Notebook") ? " *(exceto WD Blue)*" : "";
            list += `• ${item.qty}x ${item.type} ${item.capacity} (${cond})${note} — ${formatBRL(item.price)} un. (Subtotal: ${formatBRL(sub)})\n`;
        });
        msg = `Olá ${targetName}! Fiz uma cotação no site da *DiskPrice* e tenho interesse em vender:\n\n${list}\n💰 *Total Estimado: ${formatBRL(total)}*${cityLine}\n\nPodemos combinar a negociação?`;
    }

    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, "_blank");
}

window.reserveSSD = function (cap, price) {
    const msg = `Olá DiskPrice! Vi no site o *SSD ${cap} revisado no CrystalDiskInfo (${formatBRL(price)})* e gostaria de reservar / consultar disponibilidade!`;
    window.open(`https://wa.me/${WHATSAPP_BUSINESS}?text=${encodeURIComponent(msg)}`, "_blank");
};
