document.addEventListener('DOMContentLoaded', () => {
    // ============ SMOOTH SCROLL & ANCHOR LINKS ============
    const logoLink = document.querySelector('.logo-link');
    const navLinks = document.querySelectorAll('.nav-link');

    // Logo link - scroll to top
    logoLink.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Navigation links - smooth scroll to sections
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // If it's an anchor link
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    
                    // Close hamburger menu if open
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                }
            }
        });
    });

    // ============ HAMBURGER MENU ============
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // ============ TAB FUNCTIONALITY ============
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');

            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to clicked button and target content
            button.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });

    // ============ BACK TO TOP BUTTON ============
    const backToTopBtn = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ============ CANVAS NETWORK ANIMATION ============
    const canvas = document.getElementById('heroCanvas');
    const ctx = canvas.getContext('2d');
    
    let nodes = [];
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let heroSection = document.querySelector('.hero');
    
    // Set canvas size
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = heroSection.offsetHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Node class
    class Node {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 2;
            this.vy = (Math.random() - 0.5) * 2;
            this.radius = 4;
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            
            // Bounce off walls
            if (this.x - this.radius < 0 || this.x + this.radius > canvas.width) {
                this.vx *= -1;
                this.x = Math.max(this.radius, Math.min(canvas.width - this.radius, this.x));
            }
            if (this.y - this.radius < 0 || this.y + this.radius > canvas.height) {
                this.vy *= -1;
                this.y = Math.max(this.radius, Math.min(canvas.height - this.radius, this.y));
            }
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = '#99FFCC'; // Mint Green
            ctx.fill();
        }
    }
    
    // Create nodes
    for (let i = 0; i < 20; i++) {
        nodes.push(new Node());
    }
    
    // Draw line between two points
    function drawLine(x1, y1, x2, y2) {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = '#000000'; // Black
        ctx.lineWidth = 1;
        ctx.stroke();
    }
    
    // Animation loop
    function animateCanvas() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Update and draw nodes
        nodes.forEach(node => {
            node.update();
            node.draw();
        });
        
        // Draw lines from mouse to nearby nodes
        const connectionDistance = 150;
        nodes.forEach(node => {
            const distance = Math.sqrt(
                Math.pow(mouseX - node.x, 2) + Math.pow(mouseY - node.y, 2)
            );
            
            if (distance < connectionDistance) {
                drawLine(mouseX, mouseY, node.x, node.y);
            }
        });
        
        // Draw lines between nearby nodes
        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const distance = Math.sqrt(
                    Math.pow(nodes[i].x - nodes[j].x, 2) + 
                    Math.pow(nodes[i].y - nodes[j].y, 2)
                );
                
                if (distance < 100) {
                    ctx.globalAlpha = 1 - (distance / 100);
                    drawLine(nodes[i].x, nodes[i].y, nodes[j].x, nodes[j].y);
                    ctx.globalAlpha = 1;
                }
            }
        }
        
        requestAnimationFrame(animateCanvas);
    }
    
    animateCanvas();
    
    // Track mouse position
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY - heroSection.offsetTop;
    });

    // ============ TYPEWRITER EFFECT ============
    const typewriterSpan = document.getElementById('typewriter');
    const phrases = [
        'Geleceği Kodluyoruz',
        'Analiz Yapıyoruz',
        'Modeller Eğitiyoruz',
        'Kahve İçiyoruz'
    ];
    
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    let deletingSpeed = 50;
    let pauseTime = 2000;
    
    function typewriterEffect() {
        const currentPhrase = phrases[phraseIndex];
        const cursorSpan = typewriterSpan.querySelector('.cursor');
        
        if (isDeleting) {
            // Delete character
            charIndex--;
            typewriterSpan.textContent = currentPhrase.substring(0, charIndex);
            typewriterSpan.appendChild(cursorSpan);
            
            if (charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                setTimeout(typewriterEffect, 500);
                return;
            }
        } else {
            // Type character
            charIndex++;
            typewriterSpan.textContent = currentPhrase.substring(0, charIndex);
            typewriterSpan.appendChild(cursorSpan);
            
            if (charIndex === currentPhrase.length) {
                isDeleting = true;
                setTimeout(typewriterEffect, pauseTime);
                return;
            }
        }
        
        const speed = isDeleting ? deletingSpeed : typingSpeed;
        setTimeout(typewriterEffect, speed);
    }
    
    typewriterEffect();

    // ============ EXCUSE GENERATOR ============
    const excuses = [
        '🔥 GPU yandı',
        '💾 Dataset kirliydi',
        '📉 Overfitting oldu',
        '🖥️ Localde çalışıyordu',
        '🐛 Bir bug vardı ama unutdum',
        '⚡ Elektrik gitti',
        '🌐 Internet koptu',
        '🤖 Model depresyonda',
        '📊 Veriler yanlış sırada',
        '⏰ Deadlineyi kaçırdım',
        '🎲 Random seed başarısız',
        '💻 Bilgisayar krash oldu',
        '🧠 GPU belleği yetersiz',
        '📁 Dosya kaybolduydu',
        '🔗 Bağlantı koptu',
        '🎯 Target variable yok',
        '🔄 Loop sonsuz döngüye girdi',
        '🚀 Model aya uçtu',
        '🌊 Batch size çok büyüktü',
        '🎪 Circus yok'
    ];
    
    const excuseBtn = document.getElementById('excuseBtn');
    const excuseText = document.getElementById('excuseText');
    
    excuseBtn.addEventListener('click', () => {
        const randomExcuse = excuses[Math.floor(Math.random() * excuses.length)];
        excuseText.textContent = randomExcuse;
    });
});

