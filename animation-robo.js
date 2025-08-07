// Animação do logo do robô
document.addEventListener('DOMContentLoaded', function() {
        const robotIcon = document.querySelector('.logo i');
        const header = document.querySelector('header');
        
        // Variável para controlar se já animou
        let hasAnimated = false;
        
        function animateRobot() {
            // Só anima uma vez quando o header sair do topo
            if (window.scrollY > 50 && !hasAnimated) {
                robotIcon.style.animation = 'robotBounce 0.5s ease 3';
                hasAnimated = true;
                
                // Resetar após a animação para poder animar de novo
                setTimeout(() => {
                    hasAnimated = false;
                }, 3000);
            }
        }
        
        // Verifica ao carregar (caso a página já esteja scrolled)
        animateRobot();
        
        // Verifica ao scrollar
        window.addEventListener('scroll', animateRobot);
    });

    // Animação da seção hero com parallax mais intenso e suave
    document.addEventListener('DOMContentLoaded', function() {
        const heroSection = document.querySelector('.hero');
        const heroContent = document.querySelector('.hero-content');
        let lastScroll = 0;
        let ticking = false;
        
        // Configurações ajustáveis
        const parallaxIntensity = 0.7; // Aumente para mais efeito (0 a 1)
        const contentFadeStart = 0.3; // Quando começa a desaparecer (0 a 1)
        
        function updateHero(scrollPos) {
            const heroHeight = heroSection.offsetHeight;
            const scrollProgress = scrollPos / heroHeight;
            
            // Parallax mais intenso com easing
            const parallaxOffset = scrollPos * parallaxIntensity;
            heroSection.style.backgroundPositionY = `calc(50% + ${parallaxOffset * 0.5}px)`;
            heroSection.style.backgroundSize = `${100 + scrollProgress * 20}%`;
            
            // Fade mais suave e tardio
            const opacity = 1 - Math.max(0, (scrollProgress - contentFadeStart) / (1 - contentFadeStart));
            heroContent.style.opacity = opacity;
            heroContent.style.transform = `translateY(${parallaxOffset * 0.3}px) scale(${1 - scrollProgress * 0.1})`;
        }
        
        window.addEventListener('scroll', function() {
            lastScroll = window.scrollY;
            
            if (!ticking) {
                window.requestAnimationFrame(function() {
                    updateHero(lastScroll);
                    ticking = false;
                });
                ticking = true;
            }
        });
        
        // Inicialização
        updateHero(0);
        
        // Efeito de entrada mais suave
        heroContent.style.opacity = 0;
        heroContent.style.transition = 'opacity 1.2s ease-out, transform 1.2s cubic-bezier(0.22, 1, 0.36, 1)';
        setTimeout(() => {
            heroContent.style.opacity = 1;
            heroContent.style.transform = 'translateY(0)';
        }, 300);
    });