document.addEventListener('DOMContentLoaded', () => {
    
    // --- Hero Orbit Hover Interaction (Center Overlay) ---
    const orbitItems = document.querySelectorAll('.orbit-item');
    const heroOverlay = document.getElementById('hero-photo-overlay');
    const activePhoto = document.getElementById('active-orbit-photo');

    if (heroOverlay && activePhoto) {
        orbitItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                // Get the hidden img source from within the item
                const hiddenImg = item.querySelector('.item-photo');
                if (hiddenImg) {
                    const src = hiddenImg.getAttribute('src');
                    const alt = hiddenImg.getAttribute('alt');
                    
                    // Update overlay content
                    activePhoto.src = src;
                    activePhoto.alt = alt;
                    
                    // Show overlay
                    heroOverlay.classList.add('active');
                }
            });

            item.addEventListener('mouseleave', () => {
                // Hide overlay
                heroOverlay.classList.remove('active');
            });
        });
    }

    // --- Parallax Effect ---
    const parallaxItems = document.querySelectorAll('.parallax-item');
    const travelSection = document.getElementById('travel-map');
    const travelHeader = document.querySelector('.travel-artistic-header');
    
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        parallaxItems.forEach(item => {
            const speed = parseFloat(item.getAttribute('data-speed'));
            const yOffset = scrollY * speed;
            item.style.transform = `translateY(${yOffset}px)`;
        });

        // --- Fade Out Travel Header on Scroll ---
        if (travelSection && travelHeader) {
            const rect = travelSection.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            
            // Calculate progress based on position relative to viewport
            // When section top is at bottom of screen (entering): opacity 1
            // When section top reaches center of screen: opacity 0
            
            // Distance from center of viewport
            // We want it fully visible when it enters (rect.top approx windowHeight)
            // And gone when it's settled (rect.top approx 100 or 0)
            
            // Let's define the range:
            // Start fading: when rect.top < windowHeight * 0.8
            // End fading: when rect.top < windowHeight * 0.2
            
            const startFade = windowHeight * 0.9;
            const endFade = windowHeight * 0.3;
            
            let opacity = (rect.top - endFade) / (startFade - endFade);
            
            // Clamp opacity
            if (opacity < 0) opacity = 0;
            if (opacity > 1) opacity = 1;
            
            travelHeader.style.opacity = opacity;
            
            // Also fade the subtitle slightly later? No, keep it visible or fade differently?
            // User said "When I slide to this page I can't see world explore".
            // So text should be gone.
        }
    });

    // --- Reveal on Scroll (Intersection Observer) ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    // Target sections and cards to animate
    const revealElements = document.querySelectorAll('.section h2, .interest-item, .exp-item, .work-item, .about-text');
    
    // Add initial styles for reveal elements via JS or CSS class
    // Let's inject a style for this animation dynamically or assume it's handled
    // For simplicity, we'll add a class that handles opacity/transform in CSS later, 
    // but since I already wrote CSS, I will add the style injection here to ensure it works without editing CSS again immediately.
    
    const styleSheet = document.createElement("style");
    styleSheet.innerText = `
        .reveal-hidden {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.8s cubic-bezier(0.5, 0, 0, 1);
        }
        .visible {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(styleSheet);

    revealElements.forEach(el => {
        el.classList.add('reveal-hidden');
        observer.observe(el);
    });

    // --- City Tooltip Interaction ---
    const buildings = document.querySelectorAll('.city-building');
    const tooltip = document.getElementById('cityTooltip');

    buildings.forEach(building => {
        building.addEventListener('mouseenter', (e) => {
            const text = building.getAttribute('data-tooltip');
            tooltip.textContent = text;
            tooltip.classList.add('active');
        });

        building.addEventListener('mouseleave', () => {
            tooltip.classList.remove('active');
        });
    });

    // --- Navigation for Interests ---
    const travelInterest = document.querySelector('.interest-item[data-type="travel"]');
    if (travelInterest) {
        travelInterest.addEventListener('click', () => {
            const travelSection = document.getElementById('travel-map');
            if (travelSection) {
                travelSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    const aiInterest = document.querySelector('.interest-item[data-type="ai"]');
    if (aiInterest) {
        aiInterest.addEventListener('click', () => {
            const aiSection = document.getElementById('ai-journey');
            if (aiSection) {
                aiSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // --- Travel Map Interaction ---
    const countryData = {
        'Japan': [
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Japan/Kyoto.jpg', title: 'Kyoto' },
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Japan/Tokyo.jpg', title: 'Tokyo' },
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Japan/Suwa.jpg', title: 'Suwa' },
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Japan/Tokyo2.jpg', title: 'Tokyo Night' }
        ],
        'Italy': [
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Italy/Rome.jpg', title: 'Rome' },
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Italy/Napoli.jpg', title: 'Napoli' },
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Italy/pompeii.jpg', title: 'Pompeii' },
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Italy/Salerno.jpg', title: 'Salerno' }
        ],
        'Greece': [
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Greece/Santorini.jpg', title: 'Santorini' },
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Greece/Athens1.jpg', title: 'Athens' },
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Greece/Athens2.jpg', title: 'Acropolis' }
        ],
        'Egypt': [
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Egypt/Cario.jpg', title: 'Cairo' },
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Egypt/Luxor.jpg', title: 'Luxor' },
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Egypt/Aswan.jpg', title: 'Aswan' },
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Egypt/Hurghada.jpg', title: 'Hurghada' }
        ],
        'Switzerland': [
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Switzerland/Interlakern.jpg', title: 'Interlaken' },
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Switzerland/RIGI.jpg', title: 'Rigi' },
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Switzerland/Bern1.jpg', title: 'Bern' },
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Switzerland/Bern2.jpg', title: 'Bern Old Town' }
        ],
        'Sweden': [
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Sweden/Stockholm1.jpg', title: 'Stockholm' },
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Sweden/Stockholm2.jpg', title: 'City View' }
        ],
        'Finland': [
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Finland/Helsinki.jpg', title: 'Helsinki' },
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Finland/Santa Village.jpg', title: 'Santa Village' },
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Finland/Rovaniemi.jpg', title: 'Rovaniemi' },
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Finland/Arctic Circle.jpg', title: 'Arctic Circle' }
        ],
        'Turkey': [
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Turkey/Cappadocia.jpg', title: 'Cappadocia' },
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Turkey/Istanbul.jpg', title: 'Istanbul' },
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Turkey/City of Cat.jpg', title: 'Cats' },
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Turkey/Antalya.jpg', title: 'Antalya' }
        ],
        'Indonesia': [
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Indonesia/Bali.jpg', title: 'Bali' },
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Indonesia/Bromo.jpg', title: 'Bromo' },
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Indonesia/Surabaya.jpg', title: 'Surabaya' }
        ],
        'Singapore': [
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Singapore/Singapore1.jpg', title: 'Marina Bay' },
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Singapore/Singapore2.jpg', title: 'Gardens' }
        ],
        'Cambodia': [
            { src: 'https://my-web-photo.oss-cn-hongkong.aliyuncs.com/travel/Cambodia/When I was a child....jpg', title: 'Childhood Memory' }
        ]
    };

    // Metadata for countries (Icon + Name)
    const countryMeta = {
        'Japan': { icon: '⛩️ 🇯🇵', name: 'Japan' },
        'Italy': { icon: '🍕 🇮🇹', name: 'Italy' },
        'Greece': { icon: '🏛?🇬🇷', name: 'Greece' },
        'Egypt': { icon: '🐪 🇪🇬', name: 'Egypt' },
        'Switzerland': { icon: '🧀 🇨🇭', name: 'Switzerland' },
        'Sweden': { icon: '🦌 🇸🇪', name: 'Sweden' },
        'Finland': { icon: '🎅 🇫🇮', name: 'Finland' },
        'Turkey': { icon: '🎈 🇹🇷', name: 'Turkey' },
        'Indonesia': { icon: '🌋 🇮🇩', name: 'Indonesia' },
        'Singapore': { icon: '🦁 🇸🇬', name: 'Singapore' },
        'Cambodia': { icon: '🛕 🇰🇭', name: 'Cambodia' }
    };

    const mapPins = document.querySelectorAll('.map-pin');
    const photoStackContainer = document.getElementById('travel-photo-display');
    const placeholderText = document.querySelector('.placeholder-text');

    mapPins.forEach(pin => {
        pin.addEventListener('mouseenter', () => {
            const country = pin.getAttribute('data-country');
            const photos = countryData[country];
            const meta = countryMeta[country];
            
            if (photos && photos.length > 0) {
                // Clear existing
                photoStackContainer.innerHTML = '';
                photoStackContainer.classList.add('active');
                if(placeholderText) placeholderText.style.opacity = '0';

                // Create Title Overlay
                const titleDiv = document.createElement('div');
                titleDiv.className = 'country-title-overlay';
                
                // Add huge background watermark (Icon only)
                const watermark = document.createElement('div');
                watermark.className = 'country-icon';
                watermark.textContent = meta.icon.split(' ')[0]; // Just the first emoji (e.g. ⛩️)
                titleDiv.appendChild(watermark);

                // Add Active Header (Name + Flag/Symbol)
                const header = document.createElement('div');
                header.className = 'country-header-active';
                header.innerHTML = `
                    <div class="country-name-display">${meta.name}</div>
                    <div class="country-culture-symbol">${meta.icon}</div>
                `;
                titleDiv.appendChild(header);

                photoStackContainer.appendChild(titleDiv);

                // Render ALL photos (Dynamic Fanning Calculation)
                const totalPhotos = photos.length;
                const baseAngle = 15; // Max angle deviation
                const angleStep = (baseAngle * 2) / (totalPhotos - 1 || 1); 
                
                photos.forEach((photo, index) => {
                    const card = document.createElement('div');
                    card.className = 'travel-card';
                    card.innerHTML = `
                        <img src="${photo.src}" alt="${photo.title}">
                        <span>${photo.title}</span>
                    `;
                    
                    // Calculate fanning transform
                    let rotate = 0;
                    let translateX = 0;
                    let translateY = 0;

                    if (totalPhotos === 1) {
                        rotate = 0;
                    } else {
                        rotate = -baseAngle + (index * angleStep);
                        translateX = (index - (totalPhotos-1)/2) * 80; // Spread horizontally (Increased for larger cards)
                        translateY = Math.abs(index - (totalPhotos-1)/2) * -20; // Arch effect
                    }

                    // Apply styles directly for dynamic calculation
                    card.style.transform = `rotate(${rotate}deg) translateX(${translateX}px) translateY(${translateY}px)`;
                    card.style.zIndex = index + 1;
                    
                    // Add click to zoom (like About section)
                    card.addEventListener('click', (e) => {
                        e.stopPropagation(); // Prevent map click
                        // Reset all others
                        document.querySelectorAll('.travel-card').forEach(c => {
                            c.style.transform = c.getAttribute('data-original-transform');
                            c.style.zIndex = c.getAttribute('data-original-index');
                            c.classList.remove('zoomed');
                        });
                        
                        // Zoom this one (Adjusted scale for larger cards)
                        card.classList.add('zoomed');
                        card.style.zIndex = 100;
                        card.style.transform = 'scale(1.2) rotate(0deg)'; // Reduced scale slightly as cards are already big
                    });

                    // Store original state for reset
                    card.setAttribute('data-original-transform', `rotate(${rotate}deg) translateX(${translateX}px) translateY(${translateY}px)`);
                    card.setAttribute('data-original-index', index + 1);

                    photoStackContainer.appendChild(card);
                    
                    // Trigger reflow to enable transition
                    setTimeout(() => {
                        card.style.opacity = '1';
                    }, 10 * index);
                });
            }
        });
    });

    const mapContainer = document.querySelector('.map-container');
    mapContainer.addEventListener('mouseleave', () => {
        photoStackContainer.classList.remove('active');
        if(placeholderText) placeholderText.style.opacity = '0.8';
        setTimeout(() => {
             photoStackContainer.innerHTML = '<div class="placeholder-text">Hover over a pin to see my memories</div>';
        }, 500);
    });

    // --- Thinking Universe (Constellation Map) ---
    const constellations = {
        'scorpio': {
            // Scorpio: 10 stars (Adjusted for better outline fit)
            stars: [
                { x: 75, y: 20, title: '重资产去杠杆', content: 'REITs的历史使命' }, // Claws/Head
                { x: 65, y: 25, title: '扩大内需', content: '后房地产时代的经济增长' },
                { x: 55, y: 35, title: 'AIDC冷水机组', content: '磁悬浮压缩机逐步国产替代' },
                { x: 50, y: 50, title: '反内卷', content: '与供给侧结构性改革' }, // Body
                { x: 50, y: 65, title: '港股18C', content: '快一点，再快一点' },
                { x: 55, y: 80, title: '产业链出海', content: '为什么中企出海爱抱团？' },
                { x: 65, y: 90, title: '绿色RWA', content: '中国特色web3之路' },
                { x: 80, y: 90, title: 'AIDC兴起', content: '美国的“四万亿计划”' }, // Tail curve
                { x: 85, y: 80, title: '资源受益', content: '煤炭、铜、铝，先进发展的传统受益者' },
                { x: 90, y: 70, title: '机器人估值', content: '下游都跑不通，凭什么机器人较自动驾驶估值不倒挂？' } // Tail tip
            ],
            lines: [
                [0,1], [1,2], [2,3], [3,4], [4,5], [5,6], [6,7], [7,8], [8,9]
            ],
            // SVG Path data for the artistic outline
            outline: "M 80 15 Q 60 15 50 35 Q 40 55 45 75 Q 50 95 70 100 Q 90 95 95 70" 
        },
        'dipper': {
            // Big Dipper: 7 stars
            stars: [
                { x: 20, y: 40, title: '湖心亭看雪', content: '一场雪，下了几千年' }, // Handle tip
                { x: 35, y: 35, title: '历史地理', content: '匈奴南下与黄河泛滥' },
                { x: 50, y: 45, title: '人类上链', content: '如果把人“上链”会怎么样' },
                { x: 65, y: 60, title: '童真世界', content: '如果全世界只剩下12岁以下孩子会怎么样' }, // Bowl start
                { x: 65, y: 80, title: '忒修斯之船', content: '变了还是没变？' },
                { x: 85, y: 80, title: '费米悖论', content: '世界上有外星人吗？' },
                { x: 85, y: 60, title: '时代观察', content: '我们处于一个多么令人激动的时代' } // Bowl end
            ],
            lines: [
                [0,1], [1,2], [2,3], [3,4], [4,5], [5,6], [6,3] // 6-3 closes the bowl
            ]
        },
        'orion': {
            // Fu Lu Shou (Orion's Belt-ish): 3 stars (Three Stars of Fortune)
            stars: [
                { x: 30, y: 50, title: '存在', content: '人活着是为了什么？' },
                { x: 50, y: 50, title: '宇宙', content: '宇宙存在是为了什么？' },
                { x: 70, y: 50, title: '意识', content: '唯心地用唯物解释世界，如果没有“我”，宇宙还存在吗？' }
            ],
            lines: [
                [0,1], [1,2]
            ]
        }
    };

    function renderConstellation(id, data) {
        const container = document.getElementById(`constellation-${id}`);
        if (!container) return;

        const svg = container.querySelector('.constellation-svg');
        const starContainer = container.querySelector('.constellation-canvas-container');
        const tooltip = container.querySelector('.thinking-tooltip');

        // Draw Special Outline (if exists, e.g. Scorpio)
        if (data.outline) {
            const outlinePath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            // Scale the outline path coordinates to fit the 400x400 viewbox if needed, 
            // but here we used percentage-like coordinates in the path data logic.
            // Let's assume the path data is based on a 0-100 coordinate space to match %.
            // We need to transform it to 400x400 viewbox.
            // M 80 15 -> M 320 60
            
            // Actually, simpler to just define path in 0-100 space and use vector-effect or scale.
            // Let's manually map the string for now or use a simpler transform approach.
            // To be robust, let's just use the path as is but set viewBox="0 0 100 100" for the SVG?
            // No, the SVG is 400x400.
            
            // Let's re-write the path logic to use 400 scale or transform group.
            const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
            g.setAttribute('transform', 'scale(4)'); // 100 * 4 = 400
            
            outlinePath.setAttribute('d', data.outline);
            outlinePath.classList.add('scorpio-outline-path');
            g.appendChild(outlinePath);
            svg.appendChild(g);
        }

        // Draw Lines
        data.lines.forEach(pair => {
            const start = data.stars[pair[0]];
            const end = data.stars[pair[1]];
            
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            // Convert % to pixels for SVG (400x400 viewbox)
            line.setAttribute('x1', start.x * 4);
            line.setAttribute('y1', start.y * 4);
            line.setAttribute('x2', end.x * 4);
            line.setAttribute('y2', end.y * 4);
            line.classList.add('constellation-line');
            svg.appendChild(line);
        });

        // Draw Stars
        data.stars.forEach((star, index) => {
            const starNode = document.createElement('div');
            starNode.className = 'star-node';
            starNode.style.left = `${star.x}%`;
            starNode.style.top = `${star.y}%`;
            
            // Tooltip Interaction
            starNode.addEventListener('mouseenter', () => {
                tooltip.innerHTML = `<h4>${star.title}</h4><p>${star.content}</p>`;
                tooltip.classList.add('active');
            });

            starNode.addEventListener('mouseleave', () => {
                tooltip.classList.remove('active');
            });

            starContainer.appendChild(starNode);
        });
    }

    // Initialize Constellations
    renderConstellation('scorpio', constellations.scorpio);
    renderConstellation('dipper', constellations.dipper);
    renderConstellation('orion', constellations.orion);

});
