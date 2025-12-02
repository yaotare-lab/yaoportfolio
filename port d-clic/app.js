document.addEventListener('DOMContentLoaded', () => {
    // Cibler les barres de progression
    const progressBars = document.querySelectorAll('.lucky-progress-bar');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5 // Déclenche quand 50% de l'élément est visible
    };

    // Callback pour l'Intersection Observer
    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // L'élément est dans la vue, déclencher l'animation
                const bar = entry.target;
                const level = bar.getAttribute('data-level');
                
                // Mettre à jour la largeur (l'animation est gérée par la transition CSS)
                bar.style.width = level; 
                
                // Arrêter d'observer cet élément une fois l'animation déclenchée
                observer.unobserve(bar);
            }
        });
    };

    // Créer et attacher l'Observer
    const observer = new IntersectionObserver(observerCallback, observerOptions);

    progressBars.forEach(bar => {
        // Initialiser la barre à 0 pour l'animation
        bar.style.width = '0%'; 
        observer.observe(bar);
    });
});
