// Seleção dos elementos do DOM
const header = document.getElementById('main-header');
const menuBtn = document.getElementById('menu-btn');
const navMenu = document.getElementById('nav-menu');
const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;

// 1. Efeito ao rolar a página (Esmaecimento do fundo do menu)
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// 2. Abertura e Fechamento do Menu Hamburguer
menuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// 3. Alternância do Tema de Cores (Claro / Escuro)
themeToggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    body.classList.toggle('light-mode');

    // Modifica o ícone do botão de alternância (Lua / Sol)
    const icon = themeToggleBtn.querySelector('i');
    if (body.classList.contains('dark-mode')) {
        icon.classList.replace('bx-moon', 'bx-sun');
    } else {
        icon.classList.replace('bx-sun', 'bx-moon');
    }
});

// 4. Fecha o menu hambúrguer automaticamente ao selecionar um link
const navLinks = document.querySelectorAll('nav ul li a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// 5. Animação de Fade-In ao rolar a página (Intersection Observer)
const elementsToAnimate = document.querySelectorAll('.card, .galeria-item, .video-container, .depoimento-card, h2.section-title');

// Aplica a classe inicial oculta para todos os elementos via JS
elementsToAnimate.forEach(element => {
    element.classList.add('hidden-element');
});

// Configura o observador de rolagem
const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show-element');
            observer.unobserve(entry.target); // Executa a animação apenas uma vez
        }
    });
}, {
    threshold: 0.15, // Ativa quando 15% do elemento estiver na tela
    rootMargin: "0px 0px -50px 0px"
});

// Inicia a observação
elementsToAnimate.forEach(element => {
    scrollObserver.observe(element);
});

// //SCRIPT DE ANIMAÇÃO DO CARROSSEL
// document.addEventListener('DOMContentLoaded', () => {
//     const track = document.querySelector('.carousel-track');
//     const slides = Array.from(track.children);
//     const nextButton = document.querySelector('.btn-next');
//     const prevButton = document.querySelector('.btn-prev');
//     const dotsNav = document.querySelector('.carousel-nav');
//     const dots = Array.from(dotsNav.children);

//     let currentIndex = 0;

//     const updateCarousel = (index) => {
//         track.style.transform = `translateX(-${index * 100}%)`;

//         slides.forEach((slide, i) => {
//             slide.classList.toggle('active', i === index);
//         });

//         dots.forEach((dot, i) => {
//             dot.classList.toggle('active', i === index);
//         });

//         currentIndex = index;
//     };

//     nextButton.addEventListener('click', () => {
//         let nextIndex = currentIndex + 1;
//         if (nextIndex >= slides.length) nextIndex = 0;
//         updateCarousel(nextIndex);
//     });

//     prevButton.addEventListener('click', () => {
//         let prevIndex = currentIndex - 1;
//         if (prevIndex < 0) prevIndex = slides.length - 1;
//         updateCarousel(prevIndex);
//     });

//     dotsNav.addEventListener('click', e => {
//         const targetDot = e.target.closest('button');
//         if (!targetDot) return;

//         const targetIndex = dots.findIndex(dot => dot === targetDot);
//         updateCarousel(targetIndex);
//     });

//     // Autoplay opcional (passa sozinho a cada 5 segundos)
//     setInterval(() => {
//         let nextIndex = currentIndex + 1;
//         if (nextIndex >= slides.length) nextIndex = 0;
//         updateCarousel(nextIndex);
//     }, 5000);
// });

/* ==========================================
   1. LÓGICA DO CARROSSEL DE DEPOIMENTOS
========================================== */

document.addEventListener('DOMContentLoaded', () => {
    const track = document.querySelector('.carousel-track');
    const slides = Array.from(track.children);
    const nextButton = document.querySelector('.btn-next');
    const prevButton = document.querySelector('.btn-prev');
    const dotsNav = document.querySelector('.carousel-nav');
    const dots = Array.from(dotsNav.children);

    let currentIndex = 0;

    const updateCarousel = (index) => {
        track.style.transform = `translateX(-${index * 100}%)`;

        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });

        currentIndex = index;
    };

    nextButton.addEventListener('click', () => {
        let nextIndex = currentIndex + 1;
        if (nextIndex >= slides.length) nextIndex = 0;
        updateCarousel(nextIndex);
    });

    prevButton.addEventListener('click', () => {
        let prevIndex = currentIndex - 1;
        if (prevIndex < 0) prevIndex = slides.length - 1;
        updateCarousel(prevIndex);
    });

    dotsNav.addEventListener('click', e => {
        const targetDot = e.target.closest('button');
        if (!targetDot) return;

        const targetIndex = dots.findIndex(dot => dot === targetDot);
        updateCarousel(targetIndex);
    });

    setInterval(() => {
        let nextIndex = currentIndex + 1;
        if (nextIndex >= slides.length) nextIndex = 0;
        updateCarousel(nextIndex);
    }, 15000);

    /* ================================================
    2. EFEITO DE TRANSIÇÃO AO SUBIR/DESCER A PÁGINA
    ================================================ */
    // Alvos que vão receber a animação de revelação fluida
    const elementsToReveal = document.querySelectorAll(
        '.hero-content, .section-title, .artigos-grid .card, .galeria-item, .video-container, .carousel-container'
    );

    // Configuração do observador de tela
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Elemento entra na tela (descendo ou subindo) -> Adiciona a animação
                entry.target.classList.add('reveal-active');
            } else {
                // Opcional: Se você quiser que o efeito aconteça TODA vez que subir/descer,
                // remova o comentário da linha abaixo. Se preferir que anime apenas na primeira vez, deixe como está.
                entry.target.classList.remove('reveal-active');
            }
        });
    }, {
        root: null, // Usa a própria janela do navegador (viewport)
        threshold: 0.10, // Ativa quando 15% do elemento estiver visível
        rootMargin: "0px 0px -50px 0px" // Ativa um pouco antes de tocar o fundo da tela para um visual mais limpo
    });

    // Vincula todos os elementos ao observador de rolagem
    elementsToReveal.forEach(element => {
        revealObserver.observe(element);
    });
});
