document.addEventListener('DOMContentLoaded', () => {
    // Global Perfume Element
    const globalPerfume = document.getElementById('perfume-global');
    const brand = document.getElementById('brand');
    const model = document.getElementById('model');
    const cta = document.getElementById('cta');

    // Initial Reveal
    setTimeout(() => {
        if (globalPerfume) globalPerfume.classList.add('appear');
    }, 500);

    setTimeout(() => {
        brand.classList.add('appear');
    }, 1200);

    setTimeout(() => {
        model.classList.add('appear');
    }, 1500);

    setTimeout(() => {
        cta.classList.add('appear');
    }, 1800);

    const landing = document.getElementById('landing');
    let lastMouseX = window.innerWidth / 2;
    let lastMouseY = window.innerHeight / 2;

    document.addEventListener('mousemove', (e) => {
        lastMouseX = e.clientX;
        lastMouseY = e.clientY;

        // Update Spotlight Position for Hero
        landing.style.setProperty('--mouse-x', `${lastMouseX}px`);
        landing.style.setProperty('--mouse-y', `${lastMouseY}px`);
    });

    const canyonSection = document.getElementById('canyon-section');
    const sky = canyonSection ? canyonSection.querySelector('.p-sky') : null;
    const t1 = canyonSection ? canyonSection.querySelector('.p-text-1') : null;
    const t2 = canyonSection ? canyonSection.querySelector('.p-text-2') : null;
    const t3 = canyonSection ? canyonSection.querySelector('.p-text-3') : null;

    const heroImg = document.getElementById('p-hero-img');
    const skyImg = document.getElementById('p-sky-img');

    // Use requestAnimationFrame for smooth scrolling
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrollY = window.scrollY;
                const heroHeight = landing.offsetHeight;

                // --- 1. HERO SECTION & TRANSITION OUT ---
                if (scrollY <= heroHeight) {
                    const pHero = scrollY / heroHeight; // 0 to 1 as we leave hero

                    // Mouse parallax effect (only active when near top)
                    let xAxis = 0;
                    let yAxis = 0;
                    if (scrollY < 100 && globalPerfume.classList.contains('appear')) {
                        xAxis = (window.innerWidth / 2 - lastMouseX) / 25;
                        yAxis = (window.innerHeight / 2 - lastMouseY) / 25;
                    }

                    // As we scroll down from hero:
                    const scale = 1 - pHero * 0.15;
                    const translateY_vh = 5 + (pHero * 10);

                    if (globalPerfume) {
                        globalPerfume.style.transform = `translate(-50%, -50%) translateY(${translateY_vh}vh) scale(${scale}) rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
                    }

                    // Cross-fade the two perfume versions smoothly
                    if (heroImg && skyImg) {
                        heroImg.style.opacity = 1 - (pHero * 1.5); // Fades out faster
                        skyImg.style.opacity = pHero * 1.5; // Fades in faster to meet it
                    }

                    // Fade out hero text
                    if (brand) brand.style.opacity = 1 - (pHero * 2);
                    if (model) model.style.opacity = 1 - (pHero * 2);
                    if (cta) cta.style.opacity = 1 - (pHero * 2);
                }

                // --- 2. CANYON/SKY SECTION (Traveling Through) ---
                let pCanyon = 0;
                if (canyonSection && scrollY > heroHeight - window.innerHeight) {
                    const topBoundary = canyonSection.offsetTop;
                    const scrollDistance = canyonSection.scrollHeight;

                    pCanyon = (scrollY - topBoundary + window.innerHeight) / scrollDistance;
                    pCanyon = Math.max(0, Math.min(1, pCanyon));

                    // Background Parallax
                    if (sky) sky.style.transform = `translateY(-${pCanyon * 20}vh) scale(1.15)`;

                    if (scrollY > heroHeight) {
                        const travelY_vh = 15 + (pCanyon * 20);
                        const rotateZ = Math.sin(pCanyon * Math.PI) * 15;
                        const floatY_px = Math.sin(pCanyon * Math.PI * 10) * 20;
                        const scale = 0.85 - (pCanyon * 0.1);

                        if (globalPerfume) {
                            globalPerfume.style.transform = `translate(-50%, -50%) translateY(${travelY_vh}vh) translateY(${floatY_px}px) rotateZ(${rotateZ}deg) scale(${scale})`;
                        }
                    }

                    // Text Sequences in Sky section
                    if (t1) {
                        if (pCanyon < 0.3) {
                            t1.style.opacity = pCanyon < 0.1 ? pCanyon * 10 : 1 - ((pCanyon - 0.1) * 5);
                            t1.style.transform = `translateY(${(0.2 - pCanyon) * 100}vh)`;
                        } else {
                            t1.style.opacity = 0;
                        }
                    }

                    if (t2) {
                        if (pCanyon > 0.3 && pCanyon < 0.7) {
                            t2.style.opacity = Math.min(1, (pCanyon - 0.3) * 6);
                            if (pCanyon > 0.6) t2.style.opacity = 1 - (pCanyon - 0.6) * 10;
                            t2.style.transform = `translateY(${(0.5 - pCanyon) * 60}vh)`;
                        } else {
                            t2.style.opacity = 0;
                        }
                    }

                    if (t3) {
                        if (pCanyon > 0.7) {
                            t3.style.opacity = Math.min(1, (pCanyon - 0.7) * 6);
                            t3.style.transform = `translateY(${(0.9 - pCanyon) * 60}vh)`;
                        } else {
                            t3.style.opacity = 0;
                        }
                    }
                }

                // --- 3. PRODUCT SHOWCASE SECTION (Manual Slider) ---
                const showcaseSection = document.getElementById('showcase');
                if (showcaseSection && globalPerfume) {
                    const showcaseTop = showcaseSection.offsetTop;

                    // Trigger the first item's entrance animation smoothly when center of section reached
                    if (scrollY > showcaseTop - 200) {
                        const firstItem = document.getElementById('item-1');
                        if (firstItem && !firstItem.classList.contains('active-item') && !firstItem.classList.contains('prev-item')) {
                            firstItem.classList.add('active-item');
                        }
                    }

                    // Hide/Show Global Perfume based on reaching the showcase
                    if (scrollY >= showcaseTop - 100) {
                        globalPerfume.style.opacity = 0;
                        globalPerfume.style.pointerEvents = 'none';
                    } else {
                        globalPerfume.style.opacity = 1;
                        globalPerfume.style.pointerEvents = 'auto';
                    }
                }

                ticking = false;
            });
            ticking = true;
        }
    });

    // Manual Slider Logic
    const items = [
        document.getElementById('item-1'),
        document.getElementById('item-2'),
        document.getElementById('item-3')
    ];
    let currentIndex = 0;

    const updateSlider = (newIndex) => {
        // Clear old classes
        items.forEach(item => {
            item.classList.remove('active-item', 'prev-item');
        });

        const oldIndex = currentIndex;
        currentIndex = (newIndex + items.length) % items.length;

        // Set the old item to 'prev' so it slides out left
        items[oldIndex].classList.add('prev-item');
        // Set the new item to 'active' so it slides in from right to center
        items[currentIndex].classList.add('active-item');
    };

    const nextBtn = document.getElementById('next-btn');
    const prevBtn = document.getElementById('prev-btn');

    if (nextBtn) nextBtn.addEventListener('click', () => updateSlider(currentIndex + 1));
    if (prevBtn) prevBtn.addEventListener('click', () => updateSlider(currentIndex - 1));

    // Optional Touch Swipe Support
    let touchStartX = 0;
    const showcase = document.getElementById('showcase');
    if (showcase) {
        showcase.addEventListener('touchstart', e => touchStartX = e.changedTouches[0].screenX);
        showcase.addEventListener('touchend', e => {
            const touchEndX = e.changedTouches[0].screenX;
            if (touchStartX - touchEndX > 50) updateSlider(currentIndex + 1); // Swipe Left -> Next
            if (touchEndX - touchStartX > 50) updateSlider(currentIndex - 1); // Swipe Right -> Prev
        });
    }
});
