const tiltCard = document.getElementById('tilt-card');
const glare = document.querySelector('.card-glare');
const visualContainer = document.getElementById('hero-visuals');

// 3D Tilt Effect on the whole card
if (visualContainer && tiltCard) {
    visualContainer.addEventListener('mousemove', (e) => {
        const rect = tiltCard.getBoundingClientRect();
        
        // Calculate mouse position relative to card center (-1 to 1)
        const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
        const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
        
        // Tilt amount
        const rotateX = y * -20; // Max 20deg tilt
        const rotateY = x * 20;
        
        // Apply transform
        tiltCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
        tiltCard.style.transition = 'none';

        // Dynamic Glare effect 
        if(glare) {
            glare.style.opacity = '1';
            glare.style.background = `radial-gradient(circle at ${e.clientX - rect.left}px ${e.clientY - rect.top}px, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0) 70%)`;
        }
    });

    visualContainer.addEventListener('mouseleave', () => {
        // Reset transform
        tiltCard.style.transform = `rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        tiltCard.style.transition = 'transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)';
        
        // Fade out glare
        if(glare) {
            glare.style.opacity = '0';
        }
    });
}
