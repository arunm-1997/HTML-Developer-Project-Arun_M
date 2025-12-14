document.addEventListener("DOMContentLoaded", () => {
    const section = document.querySelector("#metrics-display");
    const counters = document.querySelectorAll(".metric-count");
    let started = false;

   
    const startCounting = () => {
        counters.forEach((counter) => {
            const updateCount = () => {
                const target = +counter.getAttribute("data-target");
                const count = +counter.innerText;
                
                
                const increment = target / 100; 

                if (count < target) {
                    counter.innerText = Math.ceil(count + increment);
                    setTimeout(updateCount, 20);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    // Intersection Observer setup
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting && !started) {
                startCounting();
                started = true; // Stop it from running again if user scrolls up/down
            }
        });
    }, { threshold: 0.5 }); // Trigger when 50% of the section is visible

    if (section) {
        observer.observe(section);
    }
});