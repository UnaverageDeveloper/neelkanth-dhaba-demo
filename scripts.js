/**
 * SITE_DATA: Primary configuration and content for the website.
 */
const SITE_DATA = {
    menuCategories: [
        {
            id: 'tandoor',
            label: 'Tandoor & Breads',
            items: [
                { name: 'Plain Roti', price: '₹8' },
                { name: 'Tandoori Roti', price: '₹10' },
                { name: 'Butter Roti', price: '₹10' },
                { name: 'Aloo/Gobi Paratha', price: '₹40' },
                { name: 'Paneer Paratha', price: '₹60' },
                { name: 'Laccha Paratha', price: '₹30' },
                { name: 'Butter Naan / Kulcha', price: '₹50+' }
            ]
        },
        {
            id: 'main',
            label: 'Main Course',
            items: [
                { name: 'Paneer Tikka Masala', price: '₹320' },
                { name: 'Matar Paneer', price: '₹299' },
                { name: 'Paneer Do Pyaza', price: '₹299' },
                { name: 'Kashmiri Dum Aloo', price: '₹294' },
                { name: 'Kadhi Pakoda', price: '₹242' },
                { name: 'Dal Makhani', price: '₹280' },
                { name: 'Paneer Handi', price: '₹310' },
                { name: 'Mixed Raita', price: '₹120' },
                { name: 'Pineapple Raita', price: '₹150' }
            ]
        },
        {
            id: 'fastfood',
            label: 'Fast Food',
            items: [
                { name: 'Veg Hakka Noodles', price: '₹200' },
                { name: 'Honey Chilli Potato', price: '₹199' },
                { name: 'KFC Special Momos', price: '₹230' },
                { name: 'Peri Peri French Fries', price: '₹140' },
                { name: 'Veg Burger', price: '₹120' },
                { name: 'Soya Chaap Rolls', price: '₹180' }
            ]
        },
        {
            id: 'thali',
            label: 'Thalis',
            items: [
                { name: 'Plain Thali', price: '₹80' },
                { name: 'Punjabi Chaap Thali', price: '₹120' },
                { name: 'Neelkanth Special Thali', price: '₹419' }
            ]
        }
    ],
    reviews: [
        {
            name: "Rahul Sharma",
            sentiment: "Clean washrooms and spacious parking. A must stop for families traveling to Chandigarh.",
            rating: 5
        },
        {
            name: "Priya Mehra",
            sentiment: "Best North Indian food on this stretch. Their Dal Makhani and Parathas are out of this world.",
            rating: 5
        },
        {
            name: "Amit Varma",
            sentiment: "Very spacious and hygienic. Kids enjoyed the open space. Value for money pricing.",
            rating: 4
        },
        {
            name: "Surbhi Gupta",
            sentiment: "Spacious seating and fast service even during late hours. Open till 2 AM is a lifesaver.",
            rating: 5
        }
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    gsap.registerPlugin(ScrollTrigger);

    renderMenuTabs();
    renderMenuItems('tandoor'); // Default category
    renderReviews();
    initNavbarScroll();
    initHeroAnimations();
    initSmoothScroll();
    initParallax();
});

/**
 * Renders Menu Tabs
 */
function renderMenuTabs() {
    const container = document.getElementById('menu-tabs');
    if (!container) return;

    container.innerHTML = SITE_DATA.menuCategories.map((cat, index) => `
        <button 
            class="menu-tab px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all ${index === 0 ? 'bg-[#F28C28] text-white active' : 'bg-white/10 text-gray-300 hover:bg-white/20'}"
            data-category="${cat.id}"
        >
            ${cat.label}
        </button>
    `).join('');


    container.querySelectorAll('.menu-tab').forEach(btn => {
        btn.addEventListener('click', (e) => {
            container.querySelectorAll('.menu-tab').forEach(b => {
                b.classList.remove('bg-[#F28C28]', 'text-white', 'active');
                b.classList.add('bg-white/10', 'text-gray-300');
            });
            btn.classList.add('bg-[#F28C28]', 'text-white', 'active');
            btn.classList.remove('bg-white/10', 'text-gray-300');
            renderMenuItems(btn.dataset.category);
        });
    });
}

/**
 * Renders Menu Items based on Category
 */
function renderMenuItems(categoryId) {
    const container = document.getElementById('menu-items-container');
    if (!container) return;

    const category = SITE_DATA.menuCategories.find(c => c.id === categoryId);
    if (!category) return;


    gsap.to(container, {
        opacity: 0,
        y: 10,
        duration: 0.2,
        onComplete: () => {
            container.innerHTML = `
                <div class="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                    ${category.items.map(item => `
                        <div class="flex justify-between items-end border-b border-white/10 pb-2 group">
                            <span class="text-white font-semibold group-hover:text-[#F28C28] transition-colors">${item.name}</span>
                            <span class="border-b border-dotted border-white/20 flex-grow mx-4 mb-1"></span>
                            <span class="font-bold text-[#D4AF37]">${item.price}</span>
                        </div>
                    `).join('')}
                </div>
            `;
            gsap.to(container, { opacity: 1, y: 0, duration: 0.4 });
        }
    });
}

/**
 * Renders Reviews
 */
function renderReviews() {
    const container = document.getElementById('reviews-container');
    const overallStars = document.getElementById('overall-stars');
    if (!container) return;

    if (overallStars) {
        overallStars.innerHTML = generateStarRating(3.8);
    }

    container.innerHTML = SITE_DATA.reviews.map(review => `
        <div class="bg-white p-8 rounded shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
            <div class="flex text-[#D4AF37] mb-4">${generateStarRating(review.rating)}</div>
            <p class="italic text-gray-700 mb-4 text-sm leading-relaxed">"${review.sentiment}"</p>
            <p class="font-bold text-xs uppercase tracking-widest text-[#3D2B1F]">/ ${review.name}</p>
        </div>
    `).join('');

    lucide.createIcons();
}

function generateStarRating(rating) {
    let starsHtml = '';
    const fullStars = Math.floor(rating);
    for (let i = 0; i < 5; i++) {
        starsHtml += `<i data-lucide="star" class="w-4 h-4 ${i < fullStars ? 'fill-current' : ''}"></i>`;
    }
    return starsHtml;
}

function initNavbarScroll() {
    const nav = document.getElementById('navbar');
    if (!nav) return;
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('bg-[#3D2B1F]', 'shadow-2xl', 'py-3');
            nav.classList.remove('py-4');
        } else {
            nav.classList.remove('bg-[#3D2B1F]', 'shadow-2xl', 'py-3');
            nav.classList.add('py-4');
        }
    }, { passive: true });
}

function initHeroAnimations() {
    gsap.to('.reveal-up', {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: 'power4.out',
        delay: 0.3
    });
}

function initParallax() {
    gsap.to('.parallax-bg', {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
            trigger: '.parallax-bg',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        }
    });
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                window.scrollTo({
                    top: target.offsetTop - headerOffset,
                    behavior: 'smooth'
                });
            }
        });
    });
}
