// Main JavaScript
document.addEventListener('DOMContentLoaded', () => {
    // Animate sections when they come into view
    const animateOnScroll = () => {
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (sectionTop < windowHeight * 0.75) {
                section.classList.add('fade-in');
            }
        });
    };
    
    // Initial check
    animateOnScroll();
    
    // Add scroll event listener
    window.addEventListener('scroll', animateOnScroll);
    
    // Order buttons functionality
    const orderButtons = document.querySelectorAll('[data-order]');
    orderButtons.forEach(button => {
        button.addEventListener('click', () => {
            const foodName = button.getAttribute('data-order');
            alert(`سوپاس بۆ داواکردنی ${foodName}، بەم زوانە پەیوەندی بە منەوە بکە!`);
        });
    });
});