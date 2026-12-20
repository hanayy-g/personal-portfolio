// ---------- 1. PROJECT FILTER ----------

// Get all the filter buttons and all the project cards
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

// Do something when each button is clicked
filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {

        // Remove "active" from all buttons, then add it to the clicked one
        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });
        button.classList.add("active");

        // Read which category this button wants (all, python, ...)
        const selected = button.dataset.filter;

        // Show or hide each card
        projectCards.forEach(function (card) {
            if (selected === "all" || card.dataset.category === selected) {
                card.classList.remove("hide");
            } else {
                card.classList.add("hide");
            }
        });
    });
});


// ---------- 2. FADE-IN WHEN SCROLLING ----------

// Give every card the "reveal" class (it starts invisible)
projectCards.forEach(function (card) {
    card.classList.add("reveal");
});

// The observer watches the cards and tells us when they enter the screen
const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target); // animate only once
        }
    });
}, { threshold: 0.15 });

projectCards.forEach(function (card) {
    observer.observe(card);
});