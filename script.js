// 1. Animación de Bienvenida
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('welcome-screen').style.display = 'none';
    }, 3000);
});

// --- 1. Separar letras del título automáticamente ---
const titleElement = document.getElementById('animated-title');
const text = titleElement.innerText;
titleElement.innerHTML = '';
text.split('').forEach((char, i) => {
    const span = document.createElement('span');
    span.innerText = char === ' ' ? '\u00A0' : char;
    span.style.setProperty('--i', i);
    titleElement.appendChild(span);
});

// --- 2. Efecto de Salpicadura de Agua ---
const canvas = document.getElementById('water-effect');
const ctx = canvas.getContext('2d');
let drops = [];

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

class WaterDrop {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.radius = Math.random() * 5 + 2;
        this.speedX = (Math.random() - 0.5) * 12;
        this.speedY = (Math.random() * -15) - 5;
        this.gravity = 0.6;
        this.alpha = 1;
    }
    update() {
        this.speedY += this.gravity;
        this.x += this.speedX;
        this.y += this.speedY;
        this.alpha -= 0.02;
    }
    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = 'white';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

function triggerSplash(e) {
    // Crear 40 gotas de agua en la posición del clic
    for (let i = 0; i < 40; i++) {
        drops.push(new WaterDrop(e.clientX, e.clientY));
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drops.forEach((drop, index) => {
        drop.update();
        drop.draw();
        if (drop.alpha <= 0) drops.splice(index, 1);
    });
    requestAnimationFrame(animate);
}
animate();
// 2. Sistema de Carrito
let cart = [];
let total = 0;

function addToCart(name, price) {
    cart.push({ name, price });
    updateCart();
    alert(`${name} agregado al carrito`);
}

function updateCart() {
    const cartItems = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const totalPrice = document.getElementById('total-price');
    
    cartItems.innerHTML = '';
    total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        cartItems.innerHTML += `
            <div class="cart-item">
                <p>${item.name} - $${item.price} MXN 
                <button onclick="removeFromCart(${index})">❌</button></p>
            </div>
        `;
    });

    cartCount.innerText = cart.length;
    totalPrice.innerText = total;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('active');
}

// 3. Sistema de Calificación (Estrellas)
function rateProduct(productId, rating) {
    const starsContainer = document.querySelector(`.stars[data-id="${productId}"]`);
    const stars = starsContainer.querySelectorAll('i');
    
    stars.forEach((star, i) => {
        if (i < rating) {
            star.classList.replace('far', 'fas');
        } else {
            star.classList.replace('fas', 'far');
        }
    });
}

// 4. Pago y Ticket PDF
function showCheckout() {
    if (cart.length === 0) return alert("El carrito está vacío");
    document.getElementById('checkout-modal').style.display = 'block';
}

function processPayment() {
    const address = document.getElementById('address').value;
    const cp = document.getElementById('cp').value;
    
    if (!address || !cp) return alert("Por favor llena los datos de envío");

    // Generar código clave aleatorio
    const secretCode = "CENT-" + Math.floor(Math.random() * 90000 + 10000);
    
    alert(`¡Pago Realizado!\nTu pedido está en camino.\nCódigo para el repartidor: ${secretCode}`);
    
    generatePDF(secretCode, address, total);
    
    // Resetear
    cart = [];
    updateCart();
    document.getElementById('checkout-modal').style.display = 'none';
}

function generatePDF(code, address, total) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    doc.setFontSize(22);
    doc.text("TICKET DE COMPRA - CENTOLLA", 20, 20);
    doc.setFontSize(14);
    doc.text(`Código de Entrega: ${code}`, 20, 40);
    doc.text(`Dirección: ${address}`, 20, 50);
    doc.text(`Total Pagado: $${total} MXN`, 20, 60);
    doc.text("Estado: En camino", 20, 70);
    doc.text("¡Gracias por su compra!", 20, 90);
    
    doc.save("ticket-centolla.pdf");
}
// Slider
let slideIdx = 0;
function move() {
    const slides = document.querySelectorAll('.slide');
    const images = document.querySelectorAll('.slider-wrapper img src=roja');
    slides.forEach(s => s.classList.remove('active'));
    slideIdx = (slideIdx + 1) % slides.length;
    slides[slideIdx].classList.add('active');
}
setInterval(move, 4000);

window.onload = render;
let slideIndex = 0;
const slides = document.getElementsByClassName("slide-item");
const dots = document.getElementsByClassName("dot");

function showSlides(n) {
    if (n >= slides.length) slideIndex = 0;
    if (n < 0) slideIndex = slides.length - 1;

    // Ocultar todas las imágenes
    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove("active");
        dots[i].classList.remove("active");
    }

    // Mostrar la imagen seleccionada
    slides[slideIndex].classList.add("active");
    dots[slideIndex].classList.add("active");
}

function changeSlide(n) {
    showSlides(slideIndex += n);
}

function currentSlide(n) {
    showSlides(slideIndex = n);
}

// Opcional: Cambio automático cada 2 segundos
setInterval(() => {
    changeSlide(1);
}, 5000);

// --- CONTROL DEL MODAL Y FORMULARIOS ---
function openAuthModal() {
    document.getElementById('auth-modal').style.display = 'flex';
    switchForm('login');
}

function closeAuthModal() {
    document.getElementById('auth-modal').style.display = 'none';
}

function switchForm(formType) {
    document.getElementById('login-form').style.display = formType === 'login' ? 'block' : 'none';
    document.getElementById('register-form').style.display = formType === 'register' ? 'block' : 'none';
    document.getElementById('forgot-form').style.display = formType === 'forgot' ? 'block' : 'none';
}

// --- VERIFICACIÓN DE SESIÓN (LOGIN AUTOMÁTICO AL ENTRAR) ---
document.addEventListener("DOMContentLoaded", () => {
    const savedUser = localStorage.getItem("activeUser");
    if (savedUser) {
        updateUI(savedUser);
    }
});

// --- OPERACIONES DE AUTENTICACIÓN ---

// 1. Crear Cuenta
function register(event) {
    event.preventDefault();
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const pass = document.getElementById('reg-pass').value;

    const userData = { name, email, pass };
    localStorage.setItem(email, JSON.stringify(userData)); // Guarda usuario

    alert("¡Cuenta creada! Ya puedes iniciar sesión.");
    switchForm('login');
}

// 2. Iniciar Sesión
function login(event) {
    event.preventDefault();
    const email = document.getElementById('login-email').value;
    const pass = document.getElementById('login-pass').value;
    const remember = document.getElementById('remember').checked;

    const storedUser = localStorage.getItem(email);

    if (storedUser) {
        const user = JSON.parse(storedUser);
        if (user.pass === pass) {
            if (remember) {
                localStorage.setItem("activeUser", user.name); // Mantener sesión iniciada
            } else {
                sessionStorage.setItem("activeUser", user.name); // Temporal (solo esta pestaña)
            }
            updateUI(user.name);
            closeAuthModal();
        } else {
            alert("Contraseña incorrecta.");
        }
    } else {
        alert("Este correo no está registrado.");
    }
}

// 3. Actualizar elementos visuales
function updateUI(username) {
    const userDisplay = document.getElementById('user-display');
    const btnLogout = document.getElementById('btn-logout');
    const btnNavLogin = document.getElementById('btn-nav-login');

    if (username) {
        userDisplay.innerText = `Hola, ${username}`;
        userDisplay.style.display = 'inline-block';
        btnLogout.style.display = 'inline-block';
        btnNavLogin.style.display = 'none';
    }
}

// 4. Cerrar Sesión
function logout() {
    localStorage.removeItem("activeUser");
    sessionStorage.removeItem("activeUser");
    
    document.getElementById('user-display').style.display = 'none';
    document.getElementById('btn-logout').style.display = 'none';
    document.getElementById('btn-nav-login').style.display = 'inline-block';
    
    alert("Sesión cerrada.");
}

// 5. Olvidé Contraseña (Simulado)
function forgotPassword(event) {
    event.preventDefault();
    const email = document.getElementById('forgot-email').value;
    const storedUser = localStorage.getItem(email);

    if (storedUser) {
        const user = JSON.parse(storedUser);
        alert(`Enlace enviado a ${email}.\n(Soporte simulado: Tu clave es "${user.pass}")`);
    } else {
        alert("El correo no existe.");
    }
    switchForm('login');
}