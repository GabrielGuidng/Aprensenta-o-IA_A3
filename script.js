// Navegação Mobile
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

// Toggle do menu mobile
if (navToggle && navMenu) {
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        
        // Animação do hambúrguer
        const bars = navToggle.querySelectorAll('.bar');
        bars.forEach((bar, index) => {
            if (navMenu.classList.contains('active')) {
                if (index === 0) bar.style.transform = 'rotate(45deg) translate(5px, 5px)';
                if (index === 1) bar.style.opacity = '0';
                if (index === 2) bar.style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                bar.style.transform = '';
                bar.style.opacity = '';
            }
        });
    });

    // Fechar menu ao clicar em um link
    const navLinks = navMenu.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const bars = navToggle.querySelectorAll('.bar');
            bars.forEach(bar => {
                bar.style.transform = '';
                bar.style.opacity = '';
            });
        });
    });

    // Fechar menu ao clicar fora
    document.addEventListener('click', function(event) {
        if (!navToggle.contains(event.target) && !navMenu.contains(event.target)) {
            navMenu.classList.remove('active');
            const bars = navToggle.querySelectorAll('.bar');
            bars.forEach(bar => {
                bar.style.transform = '';
                bar.style.opacity = '';
            });
        }
    });
}

// Sistema de Abas
const tabButtons = document.querySelectorAll('.tab-button');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(button => {
    button.addEventListener('click', function() {
        const targetTab = this.getAttribute('data-tab');
        
        // Remover classes ativas de todos os botões e conteúdos
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        // Adicionar classe ativa ao botão clicado
        this.classList.add('active');
        
        // Mostrar conteúdo correspondente
        const targetContent = document.getElementById(targetTab);
        if (targetContent) {
            targetContent.classList.add('active');
        }
        
        // Animação suave
        setTimeout(() => {
            if (targetContent) {
                targetContent.style.opacity = '1';
                targetContent.style.transform = 'translateY(0)';
            }
        }, 50);
    });
});

// Sistema de Acordeão
const accordionHeaders = document.querySelectorAll('.accordion-header');
const accordionContents = document.querySelectorAll('.accordion-content');

accordionHeaders.forEach(header => {
    header.addEventListener('click', function() {
        const targetAccordion = this.getAttribute('data-accordion');
        const targetContent = document.getElementById(targetAccordion);
        const isActive = this.classList.contains('active');
        
        // Fechar todos os acordeões
        accordionHeaders.forEach(h => {
            h.classList.remove('active');
            const toggle = h.querySelector('.accordion-toggle');
            if (toggle) toggle.textContent = '+';
        });
        
        accordionContents.forEach(content => {
            content.classList.remove('active');
            content.style.maxHeight = '0';
        });
        
        // Se não estava ativo, abrir o clicado
        if (!isActive) {
            this.classList.add('active');
            if (targetContent) {
                targetContent.classList.add('active');
                targetContent.style.maxHeight = targetContent.scrollHeight + 'px';
            }
            
            const toggle = this.querySelector('.accordion-toggle');
            if (toggle) toggle.textContent = '×';
        }
    });
});

// Animações de Scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animação
const animateElements = document.querySelectorAll('.card, .feature-item, .stat-item, .comparison-item, .impact-card, .recommendation-card, .flow-step');

animateElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
});

// Efeitos de hover nos cards
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Animação de números contadores
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number, .comparison-number, .crisis-number, .impact-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent.replace(/[^\d]/g, ''));
        const increment = target / 50;
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            const suffix = counter.textContent.includes('%') ? '%' : 
                          counter.textContent.includes('x') ? 'x' : '';
            counter.textContent = Math.floor(current) + suffix;
        }, 40);
    });
}

// Ativar animação de contadores quando visíveis
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

// Observar seções com contadores
const sectionsWithCounters = document.querySelectorAll('.impact-stats, .sustainability-stats, .comparison-section, .crisis-stat');
sectionsWithCounters.forEach(section => {
    counterObserver.observe(section);
});

// Navegação suave para âncoras internas
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Considerar altura do navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Adicionar classe active ao navbar baseado na rolagem
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Preloader (opcional)
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Melhorar acessibilidade - foco visível
document.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', function() {
    document.body.classList.remove('keyboard-navigation');
});

// Adicionar estilos para navegação por teclado
const style = document.createElement('style');
style.textContent = `
    .keyboard-navigation *:focus {
        outline: 2px solid var(--ods4-color) !important;
        outline-offset: 2px !important;
    }
`;
document.head.appendChild(style);

// Funcionalidade de busca (se necessário)
function searchContent(query) {
    const content = document.body.innerText.toLowerCase();
    return content.includes(query.toLowerCase());
}

// Adicionar feedback visual para interações
function addClickFeedback(element) {
    element.style.transform = 'scale(0.95)';
    setTimeout(() => {
        element.style.transform = '';
    }, 150);
}

// Aplicar feedback a todos os botões e links clicáveis
document.querySelectorAll('button, .card, .nav-link, .cta-button, .transition-button').forEach(element => {
    element.addEventListener('click', function() {
        addClickFeedback(this);
    });
});

// Lazy loading para imagens (se houver)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Gerenciamento de estado da página
const pageState = {
    currentTab: null,
    currentAccordion: null,
    scrollPosition: 0
};

// Salvar estado ao sair da página
window.addEventListener('beforeunload', function() {
    pageState.scrollPosition = window.scrollY;
    localStorage.setItem('pageState', JSON.stringify(pageState));
});

// Restaurar estado ao carregar
window.addEventListener('load', function() {
    const savedState = localStorage.getItem('pageState');
    if (savedState) {
        const state = JSON.parse(savedState);
        if (state.scrollPosition) {
            window.scrollTo(0, state.scrollPosition);
        }
    }
});

// Console log para debugging
console.log('🚀 IA & ODS Website Loaded Successfully!');
console.log('✅ Navigation System Active');
console.log('✅ Tab System Active');
console.log('✅ Accordion System Active');
console.log('✅ Scroll Animations Active');
console.log('✅ Interactive Elements Active');

// Exportar funções para uso global
window.IODSWebsite = {
    searchContent,
    animateCounters,
    addClickFeedback,
    pageState
};