// Timeline Scroll Animation Logic
document.addEventListener("DOMContentLoaded", () => {
    const nodes = document.querySelectorAll('.timeline-node');

    // Check if IntersectionObserver is supported
    if ('IntersectionObserver' in window) {
        const timelineObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                // If node is in view
                if (entry.isIntersecting) {
                    entry.target.classList.add('timeline-visible');
                    // Stop observing once it's visible (animate only once)
                    observer.unobserve(entry.target);
                }
            });
        }, {
            root: null,
            threshold: 0.15, // Trigger when 15% of the element is visible
            rootMargin: "0px 0px -50px 0px" // Trigger slightly before it hits the bottom
        });

        nodes.forEach(node => {
            timelineObserver.observe(node);
        });
    } else {
        // Fallback for older browsers
        nodes.forEach(node => {
            node.classList.add('timeline-visible');
        });
    }
});
