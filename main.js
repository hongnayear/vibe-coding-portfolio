// Smooth Scrolling for Buttons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        if (this.textContent.includes('Contact Me')) {
            alert('연락처: example@email.com');
        } else if (this.textContent.includes('View Portfolio')) {
            alert('포트폴리오 페이지로 이동합니다!');
        } else if (this.textContent.includes('Hire Me')) {
            alert('저를 고용해주셔서 감사합니다!');
        }
    });
});

// Social Media Links
document.querySelectorAll('.social-icon').forEach(icon => {
    icon.addEventListener('click', function(e) {
        e.preventDefault();
        const iconClass = this.querySelector('i').className;
        
        if (iconClass.includes('instagram')) {
            alert('Instagram 프로필로 이동합니다!');
        } else if (iconClass.includes('linkedin')) {
            alert('LinkedIn 프로필로 이동합니다!');
        } else if (iconClass.includes('youtube')) {
            alert('YouTube 채널로 이동합니다!');
        }
    });
});

// Animate Stats on Scroll
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value + '+';
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Intersection Observer for Stats Animation
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            
            animateValue(statNumbers[0], 0, 80, 2000);
            animateValue(statNumbers[1], 0, 200, 2000);
            animateValue(statNumbers[2], 0, 99, 2000);
            
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

const statsSection = document.querySelector('.stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// Skill Cards Hover Effect Enhancement
document.querySelectorAll('.skill-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.borderColor = '#10b981';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.borderColor = '#f3f4f6';
    });
});

// Add Parallax Effect to Floating Dots
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX / window.innerWidth;
    mouseY = e.clientY / window.innerHeight;
});

function animateDots() {
    const dots = document.querySelectorAll('.floating-dots .dot');
    
    dots.forEach((dot, index) => {
        const speed = (index + 1) * 0.5;
        const x = mouseX * speed * 20;
        const y = mouseY * speed * 20;
        
        dot.style.transform = `translate(${x}px, ${y}px)`;
    });
    
    requestAnimationFrame(animateDots);
}

animateDots();

// Loading Animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});

// Add Interactive Ripple Effect to Buttons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add Ripple CSS dynamically
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background-color: rgba(255, 255, 255, 0.5);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

console.log('🎨 Creative Portfolio Website Loaded Successfully!');
console.log('✨ 모든 인터랙션이 준비되었습니다!');
