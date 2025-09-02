// ES10 Style JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Header scroll effect
    const header = document.querySelector('.header');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            header.style.background = 'rgba(15, 15, 18, 0.98)';
            header.style.backdropFilter = 'blur(20px)';
        } else {
            header.style.background = 'rgba(15, 15, 18, 0.95)';
            header.style.backdropFilter = 'blur(20px)';
        }
        
        lastScrollY = currentScrollY;
    });

    // Intersection Observer for animations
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

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.feature-card, .script-card, .injector-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Floating card animation
    const floatingCard = document.querySelector('.floating-card');
    if (floatingCard) {
        let floatDirection = 1;
        setInterval(() => {
            const currentTransform = floatingCard.style.transform || 'translateY(0px)';
            const currentY = parseFloat(currentTransform.match(/-?\d+\.?\d*/) || [0])[0];
            const newY = currentY + (floatDirection * 0.5);
            
            if (newY > 10) floatDirection = -1;
            if (newY < -10) floatDirection = 1;
            
            floatingCard.style.transform = `translateY(${newY}px)`;
        }, 50);
    }

    // Button hover effects
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Card hover effects
    const cards = document.querySelectorAll('.feature-card, .script-card, .injector-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
            this.style.boxShadow = '0 20px 60px rgba(0, 0, 0, 0.4)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 10px 40px rgba(0, 0, 0, 0.3)';
        });
    });

    // Parallax effect for hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    // Typing effect for hero title (disabled to prevent HTML issues)
    // const heroTitle = document.querySelector('.hero-title');
    // if (heroTitle) {
    //     const text = heroTitle.innerHTML;
    //     heroTitle.innerHTML = '';
    //     
    //     let i = 0;
    //     const typeWriter = () => {
    //         if (i < text.length) {
    //             heroTitle.innerHTML += text.charAt(i);
    //             i++;
    //             setTimeout(typeWriter, 50);
    //         }
    //     };
    //     
    //     setTimeout(typeWriter, 1000);
    // }

    // Counter animation for stats
    const animateCounter = (element, target, duration = 2000) => {
        let start = 0;
        const increment = target / (duration / 16);
        
        const timer = setInterval(() => {
            start += increment;
            element.textContent = Math.floor(start);
            
            if (start >= target) {
                element.textContent = target;
                clearInterval(timer);
            }
        }, 16);
    };

    // Stats animation when visible
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statElements = entry.target.querySelectorAll('.stat-number');
                statElements.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-target'));
                    animateCounter(stat, target);
                });
                statsObserver.unobserve(entry.target);
            }
        });
    });

    const statsSection = document.querySelector('.stats');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // Mobile menu toggle (if needed)
    const createMobileMenu = () => {
        const header = document.querySelector('.header-content');
        const nav = document.querySelector('.nav');
        
        if (window.innerWidth <= 768) {
            if (!document.querySelector('.mobile-menu-toggle')) {
                const toggle = document.createElement('button');
                toggle.className = 'mobile-menu-toggle';
                toggle.innerHTML = '☰';
                toggle.style.cssText = `
                    background: none;
                    border: none;
                    color: var(--text-primary);
                    font-size: 1.5rem;
                    cursor: pointer;
                    display: block;
                `;
                
                header.appendChild(toggle);
                
                toggle.addEventListener('click', () => {
                    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
                });
                
                nav.style.display = 'none';
                nav.style.flexDirection = 'column';
                nav.style.position = 'absolute';
                nav.style.top = '100%';
                nav.style.left = '0';
                nav.style.right = '0';
                nav.style.background = 'var(--bg-primary)';
                nav.style.padding = '1rem';
                nav.style.borderTop = '1px solid var(--border)';
            }
        } else {
            const toggle = document.querySelector('.mobile-menu-toggle');
            if (toggle) {
                toggle.remove();
            }
            nav.style.display = 'flex';
            nav.style.flexDirection = 'row';
            nav.style.position = 'static';
            nav.style.background = 'none';
            nav.style.padding = '0';
            nav.style.borderTop = 'none';
        }
    };

    createMobileMenu();
    window.addEventListener('resize', createMobileMenu);

    // Add loading animation
    const addLoadingAnimation = () => {
        const style = document.createElement('style');
        style.textContent = `
            .loading {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: var(--bg-primary);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 9999;
                transition: opacity 0.5s ease;
            }
            
            .loading-spinner {
                width: 50px;
                height: 50px;
                border: 3px solid var(--border);
                border-top: 3px solid var(--primary);
                border-radius: 50%;
                animation: spin 1s linear infinite;
            }
            
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
        
        const loader = document.createElement('div');
        loader.className = 'loading';
        loader.innerHTML = '<div class="loading-spinner"></div>';
        document.body.appendChild(loader);
        
        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.style.opacity = '0';
                setTimeout(() => {
                    loader.remove();
                }, 500);
            }, 1000);
        });
    };

    // Initialize loading animation
    addLoadingAnimation();

    // Add particle effect
    const addParticleEffect = () => {
        const canvas = document.createElement('canvas');
        canvas.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: -1;
            opacity: 0.1;
        `;
        document.body.appendChild(canvas);
        
        const ctx = canvas.getContext('2d');
        const particles = [];
        
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        
        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
                this.size = Math.random() * 2 + 1;
            }
            
            update() {
                this.x += this.vx;
                this.y += this.vy;
                
                if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
                if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
            }
            
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = '#6366f1';
                ctx.fill();
            }
        }
        
        for (let i = 0; i < 50; i++) {
            particles.push(new Particle());
        }
        
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            particles.forEach(particle => {
                particle.update();
                particle.draw();
            });
            
            requestAnimationFrame(animate);
        };
        
        animate();
    };

    // Initialize particle effect
    addParticleEffect();

    // Add scroll progress indicator
    const addScrollProgress = () => {
        const progressBar = document.createElement('div');
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(135deg, var(--primary), var(--secondary));
            z-index: 1001;
            transition: width 0.1s ease;
        `;
        document.body.appendChild(progressBar);
        
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            const docHeight = document.body.scrollHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            progressBar.style.width = scrollPercent + '%';
        });
    };

    // Initialize scroll progress
    addScrollProgress();

    // Snake Game
    initSnakeGame();

    console.log('🚀 𝗦𝗖𝗥𝗜𝗣𝗧𝗠𝗔𝗨𝗦𝗥𝗕 Website loaded successfully!');
});

// Snake Game Implementation
function initSnakeGame() {
    const canvas = document.getElementById('gameCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const scoreElement = document.getElementById('score');
    const highScoreElement = document.getElementById('high-score');
    const startBtn = document.getElementById('startBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const resetBtn = document.getElementById('resetBtn');
    
    // Game variables
    const gridSize = 20;
    const tileCount = canvas.width / gridSize;
    
    let snake = [
        {x: 10, y: 10}
    ];
    let food = {};
    let dx = 0;
    let dy = 0;
    let score = 0;
    let highScore = localStorage.getItem('snakeHighScore') || 0;
    let gameRunning = false;
    let gamePaused = false;
    let soundEnabled = localStorage.getItem('snakeSoundEnabled') !== 'false';
    
    // Sound effects - create programmatically
    const sounds = {
        eat: createBeepSound(800, 0.1, 'sine'),
        gameOver: createBeepSound(200, 0.5, 'sawtooth'),
        move: createBeepSound(400, 0.05, 'square')
    };
    
    // Function to create beep sounds
    function createBeepSound(frequency, duration, type = 'sine') {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = frequency;
        oscillator.type = type;
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
        
        return {
            play: function() {
                try {
                    const newOscillator = audioContext.createOscillator();
                    const newGainNode = audioContext.createGain();
                    
                    newOscillator.connect(newGainNode);
                    newGainNode.connect(audioContext.destination);
                    
                    newOscillator.frequency.value = frequency;
                    newOscillator.type = type;
                    
                    newGainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
                    newGainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
                    
                    newOscillator.start(audioContext.currentTime);
                    newOscillator.stop(audioContext.currentTime + duration);
                } catch (e) {
                    console.log('Audio not available');
                }
            }
        };
    }
    
    // Emojis for different elements
    const emojis = {
        snake: '🐍',
        food: '🍎',
        wall: '🧱',
        gameOver: '💀',
        victory: '🎉',
        pause: '⏸️',
        play: '▶️'
    };
    
    // Initialize high score
    highScoreElement.textContent = highScore;
    
    // Generate random food position
    function randomFood() {
        food = {
            x: Math.floor(Math.random() * tileCount),
            y: Math.floor(Math.random() * tileCount)
        };
        
        // Make sure food doesn't spawn on snake
        for (let segment of snake) {
            if (segment.x === food.x && segment.y === food.y) {
                randomFood();
                return;
            }
        }
    }
    
    // Draw game elements
    function drawGame() {
        // Clear canvas with gradient background
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, '#0f0f12');
        gradient.addColorStop(1, '#1a1b23');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw grid
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.lineWidth = 1;
        for (let i = 0; i <= tileCount; i++) {
            ctx.beginPath();
            ctx.moveTo(i * gridSize, 0);
            ctx.lineTo(i * gridSize, canvas.height);
            ctx.stroke();
            
            ctx.beginPath();
            ctx.moveTo(0, i * gridSize);
            ctx.lineTo(canvas.width, i * gridSize);
            ctx.stroke();
        }
        
        // Draw snake body with gradient
        for (let i = 1; i < snake.length; i++) {
            const segment = snake[i];
            const gradient = ctx.createRadialGradient(
                segment.x * gridSize + gridSize/2, 
                segment.y * gridSize + gridSize/2, 
                0,
                segment.x * gridSize + gridSize/2, 
                segment.y * gridSize + gridSize/2, 
                gridSize/2
            );
            gradient.addColorStop(0, '#10b981');
            gradient.addColorStop(1, '#059669');
            ctx.fillStyle = gradient;
            ctx.fillRect(segment.x * gridSize + 2, segment.y * gridSize + 2, gridSize - 4, gridSize - 4);
        }
        
        // Draw snake head with special styling
        const head = snake[0];
        const headGradient = ctx.createRadialGradient(
            head.x * gridSize + gridSize/2, 
            head.y * gridSize + gridSize/2, 
            0,
            head.x * gridSize + gridSize/2, 
            head.y * gridSize + gridSize/2, 
            gridSize/2
        );
        headGradient.addColorStop(0, '#34d399');
        headGradient.addColorStop(1, '#059669');
        ctx.fillStyle = headGradient;
        ctx.fillRect(head.x * gridSize + 1, head.y * gridSize + 1, gridSize - 2, gridSize - 2);
        
        // Draw eyes on snake head
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(head.x * gridSize + 6, head.y * gridSize + 6, 3, 3);
        ctx.fillRect(head.x * gridSize + 11, head.y * gridSize + 6, 3, 3);
        
        // Draw food with pulsing effect
        const time = Date.now() * 0.005;
        const pulse = Math.sin(time) * 0.1 + 0.9;
        const foodSize = (gridSize - 4) * pulse;
        const offset = (gridSize - foodSize) / 2;
        
        const foodGradient = ctx.createRadialGradient(
            food.x * gridSize + gridSize/2, 
            food.y * gridSize + gridSize/2, 
            0,
            food.x * gridSize + gridSize/2, 
            food.y * gridSize + gridSize/2, 
            foodSize/2
        );
        foodGradient.addColorStop(0, '#fbbf24');
        foodGradient.addColorStop(0.5, '#f59e0b');
        foodGradient.addColorStop(1, '#d97706');
        ctx.fillStyle = foodGradient;
        ctx.fillRect(food.x * gridSize + offset, food.y * gridSize + offset, foodSize, foodSize);
        
        // Draw food emoji
        ctx.font = `${gridSize - 4}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(emojis.food, food.x * gridSize + gridSize/2, food.y * gridSize + gridSize/2);
    }
    
    // Move snake
    function moveSnake() {
        if (!gameRunning || gamePaused) return;
        
        const head = {x: snake[0].x + dx, y: snake[0].y + dy};
        
        // Check wall collision
        if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
            gameOver();
            return;
        }
        
        // Check self collision
        for (let segment of snake) {
            if (head.x === segment.x && head.y === segment.y) {
                gameOver();
                return;
            }
        }
        
        snake.unshift(head);
        
        // Check food collision
        if (head.x === food.x && head.y === food.y) {
            score += 10;
            scoreElement.textContent = score;
            // Play eat sound
            if (soundEnabled) {
                try {
                    sounds.eat.play();
                } catch (e) {}
            }
            randomFood();
        } else {
            snake.pop();
        }
    }
    
    // Game over
    function gameOver() {
        gameRunning = false;
        gamePaused = false;
        
        // Play game over sound
        if (soundEnabled) {
            try {
                sounds.gameOver.play();
            } catch (e) {}
        }
        
        if (score > highScore) {
            highScore = score;
            localStorage.setItem('snakeHighScore', highScore);
            highScoreElement.textContent = highScore;
        }
        
        startBtn.textContent = 'Начать игру';
        startBtn.disabled = false;
        pauseBtn.disabled = true;
        pauseBtn.textContent = 'Пауза';
        
        // Show game over message with emojis
        ctx.fillStyle = 'rgba(0, 0, 0, 0.9)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#ef4444';
        ctx.font = 'bold 28px Inter';
        ctx.textAlign = 'center';
        ctx.fillText(`${emojis.gameOver} Игра окончена!`, canvas.width / 2, canvas.height / 2 - 40);
        
        ctx.fillStyle = '#ffffff';
        ctx.font = '18px Inter';
        ctx.fillText(`Счет: ${score}`, canvas.width / 2, canvas.height / 2 - 10);
        
        if (score > 0 && score === highScore) {
            ctx.fillStyle = '#fbbf24';
            ctx.font = '16px Inter';
            ctx.fillText(`${emojis.victory} Новый рекорд!`, canvas.width / 2, canvas.height / 2 + 15);
        }
        
        ctx.fillStyle = '#a1a1aa';
        ctx.font = '14px Inter';
        ctx.fillText('Нажмите "Начать игру" для новой игры', canvas.width / 2, canvas.height / 2 + 40);
    }
    
    // Start game
    function startGame() {
        if (gameRunning) {
            // Pause/Resume
            gamePaused = !gamePaused;
            pauseBtn.textContent = gamePaused ? `${emojis.play} Продолжить` : `${emojis.pause} Пауза`;
        } else {
            // Start new game
            snake = [{x: 10, y: 10}];
            dx = 0;
            dy = 0;
            score = 0;
            scoreElement.textContent = score;
            gameRunning = true;
            gamePaused = false;
            randomFood();
            startBtn.textContent = `${emojis.pause} Пауза`;
            pauseBtn.disabled = false;
            pauseBtn.textContent = `${emojis.pause} Пауза`;
        }
    }
    
    // Reset game
    function resetGame() {
        gameRunning = false;
        gamePaused = false;
        snake = [{x: 10, y: 10}];
        dx = 0;
        dy = 0;
        score = 0;
        scoreElement.textContent = score;
        startBtn.textContent = `${emojis.play} Начать игру`;
        startBtn.disabled = false;
        pauseBtn.disabled = true;
        pauseBtn.textContent = `${emojis.pause} Пауза`;
        randomFood();
        drawGame();
    }
    
    // Handle keyboard input
    function handleKeyPress(e) {
        if (!gameRunning) return;
        
        const key = e.key.toLowerCase();
        
        switch (key) {
            case 'arrowup':
            case 'w':
                if (dy !== 1) {
                    dx = 0;
                    dy = -1;
                }
                break;
            case 'arrowdown':
            case 's':
                if (dy !== -1) {
                    dx = 0;
                    dy = 1;
                }
                break;
            case 'arrowleft':
            case 'a':
                if (dx !== 1) {
                    dx = -1;
                    dy = 0;
                }
                break;
            case 'arrowright':
            case 'd':
                if (dx !== -1) {
                    dx = 1;
                    dy = 0;
                }
                break;
            case ' ':
                e.preventDefault();
                startGame();
                break;
        }
    }
    
    // Game loop
    function gameLoop() {
        moveSnake();
        drawGame();
    }
    
    // Sound toggle functionality
    const soundToggle = document.getElementById('soundToggle');
    if (soundToggle) {
        soundToggle.textContent = soundEnabled ? '🔊 Звук' : '🔇 Звук';
        soundToggle.addEventListener('click', () => {
            soundEnabled = !soundEnabled;
            localStorage.setItem('snakeSoundEnabled', soundEnabled);
            soundToggle.textContent = soundEnabled ? '🔊 Звук' : '🔇 Звук';
        });
    }
    
    // Event listeners
    startBtn.addEventListener('click', startGame);
    pauseBtn.addEventListener('click', startGame);
    resetBtn.addEventListener('click', resetGame);
    document.addEventListener('keydown', handleKeyPress);
    
    // Initialize game
    randomFood();
    drawGame();
    
    // Start game loop
    setInterval(gameLoop, 150);
}
