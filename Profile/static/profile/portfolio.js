const slides = [...document.querySelectorAll("[data-slide]")];
const cards = [...document.querySelectorAll("[data-category]")];
const progress = document.querySelector(".progress");
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

let frame;
function drawScroll() {
    frame = undefined;
    const height = window.innerHeight;
    const scrollRange = document.documentElement.scrollHeight - height;
    progress.style.transform = `scaleX(${scrollRange > 0 ? window.scrollY / scrollRange : 0})`;

    if (motionPreference.matches) return;

    slides.forEach((slide, index) => {
        if (slide.hidden) return;
        const bounds = slide.getBoundingClientRect();
        // Subtract the previous shift so that the effect stays anchored to layout.
        const top = bounds.top - (Number(slide.dataset.shift) || 0);
        const depth = clamp((top - height * 0.51) / (height * 0.49), 0, 1);
        const direction = index % 2 ? -1 : 1;
        const shift = depth * 32;
        slide.dataset.shift = shift;
        slide.style.setProperty("--slide-y", `${shift}px`);
        slide.style.setProperty("--slide-x", `${depth * direction * 25}px`);
        slide.style.setProperty("--slide-tilt", `${depth * direction * 14}deg`);
    });
    document.documentElement.style.setProperty("--hero-turn", `${clamp(window.scrollY / height, 0, 1) * 12}deg`);
}

function queueScroll() {
    if (frame === undefined) frame = requestAnimationFrame(drawScroll);
}

const filters = document.querySelector(".filters");
const buttons = [...filters.querySelectorAll("button")];
filters.hidden = false;
buttons.forEach(button => {
    button.addEventListener("click", () => {
        buttons.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
        let count = 0;
        cards.forEach(card => {
            card.hidden = button.dataset.filter !== "all" && button.dataset.filter !== card.dataset.category;
            if (!card.hidden) count += 1;
        });
        document.querySelector("#filter-status").textContent = `Showing ${count} projects.`;
        queueScroll();
    });
});

window.addEventListener("scroll", queueScroll, { passive: true });
window.addEventListener("resize", queueScroll);
motionPreference.addEventListener("change", queueScroll);
queueScroll();