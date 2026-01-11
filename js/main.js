gsap.registerPlugin(ScrollTrigger);

// Smooth scrolling
const lenis = new Lenis({
    smooth: true,
    lerp: 0.08,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Hero text animations
gsap.from(".hero-eyebrow", {
    opacity: 0,
    y: 20,
    duration: 1,
    ease: "power2.out",
});

gsap.from(".hero-title", {
    opacity: 0,
    y: 30,
    duration: 1.2,
    delay: 0.2,
    ease: "power2.out",
});

gsap.from(".hero-subtitle", {
    opacity: 0,
    y: 20,
    duration: 1,
    delay: 0.4,
    ease: "power2.out",
});

// Hero exit animation
gsap.to(".hero-content", {
    opacity: 0,
    y: -60,
    ease: "none",
    scrollTrigger: {
        trigger: ".hero",
        start: "bottom top",
        end: "bottom+=200 top",
        scrub: true,
    },
});

// Hero image animation
gsap.to(".hero-media", {
    x: "100%",
    opacity: 0.6,
    ease: "none",
    scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
    },
});

gsap.from(".hero-media img", {
    opacity: 0,
    y: 40,
    scale: 1.03,
    duration: 1.4,
    delay: 0.3,
    ease: "power3.out",
});

// Horizontal scroll animation
const track = document.querySelector(".track");
const panels = gsap.utils.toArray(".panel");

const horizontalTween = gsap.to(track, {
    xPercent: -100 * (panels.length - 1),
    ease: "none",
    scrollTrigger: {
        id: "horizontalScroll",
        trigger: ".horizontal",
        pin: true,
        scrub: 1.4,
        start: "top top",
        end: () => "+=" + window.innerWidth * panels.length,
        invalidateOnRefresh: true,
    },
});

// Text motion synced to horizontal scroll
panels.forEach((panel) => {
    const text = panel.querySelector(".panel-text");

    if (!text) return;

    gsap.fromTo(
        text,
        { opacity: 0, y: 40 },
        {
            opacity: 1,
            y: 0,
            ease: "power2.out",
            duration: 0.8,
            scrollTrigger: {
                trigger: panel,
                containerAnimation: horizontalTween,
                start: "left 55%",
                end: "right 45%",
                toggleActions: "play reverse play reverse",
                invalidateOnRefresh: true,
            },
        }
    );
});

// Image motion synced to horizontal scroll
panels.forEach((panel, index) => {
    if (index === 0) return;

    const img = panel.querySelector("img");

    gsap.fromTo(
        img,
        { scale: 1.08, x: "-2%" },
        {
            scale: 1,
            x: "2%",
            ease: "none",
            scrollTrigger: {
                trigger: panel,
                containerAnimation: horizontalTween,
                scrub: 1.2,
                invalidateOnRefresh: true,
            },
        }
    );
});

gsap.fromTo(
    panels[0].querySelector("img"),
    { scale: 1.15 },
    {
        scale: 1,
        scrollTrigger: {
            trigger: ".horizontal",
            start: "top center",
            scrub: true,
        },
    }
);

// Fade-up animations
const faders = document.querySelectorAll(".fade-up");

const appearOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
};

const appearOnScroll = new IntersectionObserver(function (entries, observer) {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
    });
}, appearOptions);

faders.forEach((fader) => {
    appearOnScroll.observe(fader);
});
