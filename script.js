const waNumber = "6281515521739";
const price = 15000;
let cart = [];
let userEmail = "";

// 30 Produk
const products = [
    { id: 1, title: "Dino Ungu Awan", theme: "Dinosaurus", img: "https://cdn.phototourl.com/free/2026-05-07-87b58cfe-9faf-4d3d-9ba5-2c2199261b97.jpg" },
    { id: 2, title: "Kebun Jeruk Pastel", theme: "Buah", img: "https://cdn.phototourl.com/free/2026-05-07-878b388d-f28e-473a-8380-e9d3d4212f59.jpg" },
    { id: 3, title: "Bunga Kapas Lilac", theme: "Bunga", img: "https://cdn.phototourl.com/free/2026-05-07-08d5e29c-5e29-46d5-bf29-54d07794b633.jpg" },
    { id: 4, title: "Kucing Kapas", theme: "Hewan", img: "https://cdn.phototourl.com/free/2026-05-07-8e46bce2-f879-4c84-b106-8c9af40c015c.jpg" },
    // Looping otomatis untuk sisa produk hingga 30
];

for (let i = 5; i <= 30; i++) {
    const themes = ["Hewan", "Buah", "Bunga", "Dinosaurus"];
    const randomTheme = themes[Math.floor(Math.random() * themes.length)];
    products.push({
        id: i,
        title: `${randomTheme} Estetik ${i}`,
        theme: randomTheme,
        img: `https://placehold.co/400x500/f3f0ff/9d81d1?text=${randomTheme}+${i}`
    });
}

// 1. Fungsi Navigasi Halaman
function showPage(pageId) {
    if (!userEmail) return; // Proteksi wajib login

    document.querySelectorAll('.page-content').forEach(p => p.classList.add('hidden'));
    document.getElementById(`page-${pageId}`).classList.remove('hidden');
    window.scrollTo(0, 0);
}

// 2. Fungsi Login
document.getElementById('main-login-btn').addEventListener('click', () => {
    const email = prompt("Masukkan email Gmail kamu:");
    if (email && email.includes("@gmail.com")) {
        userEmail = email;
        document.getElementById('login-overlay').classList.add('hidden');
        document.getElementById('navbar').classList.remove('hidden');
        showPage('home');
    } else {
        alert("Ops! Gunakan email Gmail ya cantik ✨");
    }
});

// 3. Render Katalog
function renderKatalog() {
    const grid = document.getElementById('product-grid');
    products.forEach(p => {
        const card = document.createElement('div');
        card.className = "product-card";
        card.innerHTML = `
            <div class="img-container">
                <img src="${p.img}" alt="${p.title}">
            </div>
            <p class="text-xs font-bold text-purple-300 uppercase tracking-widest">${p.theme}</p>
            <h3 class="text-xl font-bold text-gray-700 mb-2">${p.title}</h3>
            <div class="flex justify-between items-center mt-4">
                <span class="font-bold text-purple-500">Rp 15.000</span>
                <button onclick="addToCart('${p.title}')" class="bg-purple-100 p-3 rounded-full hover:bg-purple-200 transition">
                    🧺
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// 4. Keranjang & Checkout
function addToCart(title) {
    cart.push(title);
    const cartEl = document.getElementById('floating-cart');
    cartEl.classList.remove('translate-x-[150%]');
    document.getElementById('cart-count').innerText = `${cart.length} Buku terpilih`;
}

document.getElementById('checkout-btn').addEventListener('click', () => {
    const total = cart.length * price;
    const items = cart.map((item, i) => `${i+1}. ${item}`).join('%0A');
    const message = `Halo Tinta Imajinasi! ☁️%0A%0A` +
                    `Saya ingin memesan buku mewarnai:%0A${items}%0A%0A` +
                    `*Total Harga:* Rp ${total.toLocaleString('id-ID')}%0A` +
                    `*Email Pembeli:* ${userEmail}%0A%0A` +
                    `Mohon instruksi selanjutnya ya! 🧺`;
    
    window.open(`https://wa.me/${waNumber}?text=${message}`, '_blank');
});

// 5. Logout
document.getElementById('logout-btn').addEventListener('click', () => {
    location.reload(); // Reset state aplikasi
});

renderKatalog();
