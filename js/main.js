/* ==========================================================================
   Sai Krishna Poultry Equipments (SKPE) — Interactive Application Logic
   ========================================================================== */

(function () {
    "use strict";

    // ===== PRODUCTS DATA (All 35 SKPE products preserved with local assets) =====
    const products = [
        { name: 'Baby Chick Drinker', cat: 'drinking', catLabel: 'Drinking', img: 'assets/images/products/Baby-Chick-Drinker.png', url: 'https://saikrishnapoultry.co.in/baby-chick-drinker/' },
        { name: 'Chick Drinker', cat: 'drinking', catLabel: 'Drinking', img: 'assets/images/products/Chick-Drinker.png', url: 'https://saikrishnapoultry.co.in/chick-drinker/' },
        { name: 'Jumbo Drinker', cat: 'drinking', catLabel: 'Drinking', img: 'assets/images/products/jumbo-drinker.png', url: 'https://saikrishnapoultry.co.in/jumbo-drinker/' },
        { name: 'Deluxe Drinker', cat: 'drinking', catLabel: 'Drinking', img: 'assets/images/products/Deluxe-Drinker.png', url: 'https://saikrishnapoultry.co.in/deluxe-drinker/' },
        { name: 'Deluxe Jumbo Drinker', cat: 'drinking', catLabel: 'Drinking', img: 'assets/images/products/Deluxe-Jumbo-Drinker.png', url: 'https://saikrishnapoultry.co.in/deluxe-jumbo-drinker/' },
        { name: 'Grower Drinker', cat: 'drinking', catLabel: 'Drinking', img: 'assets/images/products/grower-drinker.png', url: 'https://saikrishnapoultry.co.in/grower-drinker/' },
        { name: 'Automatic Nipple Drinking System', cat: 'drinking', catLabel: 'Drinking', img: 'assets/images/products/Nipples-&-Pressure-Regulator.png', url: 'https://saikrishnapoultry.co.in/automatic-nipple-drinking-system/' },

        { name: 'Chick Feeder', cat: 'feeding', catLabel: 'Feeding', img: 'assets/images/products/Chick-Feeder.png', url: 'https://saikrishnapoultry.co.in/chick-feeder/' },
        { name: 'Patent Pan Feeder (Auto)', cat: 'feeding', catLabel: 'Feeding', img: 'assets/images/products/Turbo-Feeder.png', url: 'https://saikrishnapoultry.co.in/patent-pan-feeder-auto/' },
        { name: 'Feeder', cat: 'feeding', catLabel: 'Feeding', img: 'assets/images/products/Feeder.png', url: 'https://saikrishnapoultry.co.in/feeder/' },
        { name: 'Innopan Auto Feeder', cat: 'feeding', catLabel: 'Feeding', img: 'assets/images/products/Parent-Feeder.png', url: 'https://saikrishnapoultry.co.in/parent-feeders/' },
        { name: 'Baby Chick Feeder', cat: 'feeding', catLabel: 'Feeding', img: 'assets/images/products/Baby-Chick-Feeder.png', url: 'https://saikrishnapoultry.co.in/baby-chick-feeder/' },

        { name: 'Foggers', cat: 'climate', catLabel: 'Climate', img: 'assets/images/products/foggers.png', url: 'https://saikrishnapoultry.co.in/foggers/' },
        { name: 'Sprinklers', cat: 'climate', catLabel: 'Climate', img: 'assets/images/products/Sprinklers.png', url: 'https://saikrishnapoultry.co.in/sprinklers/' },
        { name: 'Ventilator / Box Fan', cat: 'climate', catLabel: 'Climate', img: 'assets/images/products/box-Fan.png', url: 'https://saikrishnapoultry.co.in/ventilation-and-cooling-systems/' },
        { name: 'Cooling Pad & Controllers', cat: 'climate', catLabel: 'Climate', img: 'assets/images/products/cooling-pad.png', url: 'https://saikrishnapoultry.co.in/cooling-pad-controllers/' },
        { name: 'Cone Fan (SCS 50)', cat: 'climate', catLabel: 'Climate', img: 'assets/images/products/Cone-Fan.png', url: 'https://saikrishnapoultry.co.in/ventilation-and-cooling-systems/' },

        { name: 'Egg Tray', cat: 'transport', catLabel: 'Transport', img: 'assets/images/products/egg-tray.png', url: 'https://saikrishnapoultry.co.in/egg-tray/' },
        { name: 'Chick Transport Box', cat: 'transport', catLabel: 'Transport', img: 'assets/images/products/Chick-transport.png', url: 'https://saikrishnapoultry.co.in/chick-transport-box/' },
        { name: 'Bird Transport Box', cat: 'transport', catLabel: 'Transport', img: 'assets/images/products/Bird-Transport.png', url: 'https://saikrishnapoultry.co.in/bird-transport-box/' },

        { name: 'Electric Brooder', cat: 'brooding', catLabel: 'Brooding', img: 'assets/images/products/Electric-Brooder.png', url: 'https://saikrishnapoultry.co.in/electric-brooder/' },
        { name: 'Electric Brooder with Thermostat & Fan', cat: 'brooding', catLabel: 'Brooding', img: 'assets/images/products/Electric-Brooder-with-Themostat-&-Fan.png', url: 'https://saikrishnapoultry.co.in/electric-brooder-with-themostat-fan-super-deluxe/' },

        { name: 'G-Kill Flame Gun (Baby)', cat: 'other', catLabel: 'Other', img: 'assets/images/products/G-Kill-Flame-GunBaby.png', url: 'https://saikrishnapoultry.co.in/g-kill-flame-gun-baby/' },
        { name: 'G-Kill Flame Gun (2 Burner)', cat: 'other', catLabel: 'Other', img: 'assets/images/products/G-Kill-Flame-Gun-(2-Burner).png', url: 'https://saikrishnapoultry.co.in/g-kill-flame-gun-2-burner/' },
        { name: 'Vaccinator', cat: 'other', catLabel: 'Other', img: '', fallbackIcon: 'fa-syringe', url: 'https://saikrishnapoultry.co.in/vaccinator/' },
        { name: 'Debeaker Machine', cat: 'other', catLabel: 'Other', img: 'assets/images/products/Debeaker-Machine-Manual.png', url: 'https://saikrishnapoultry.co.in/debeaker-machine-manual/' },

        { name: 'Automatic Nipple Drinking System', cat: 'ec', catLabel: 'EC Farm', img: 'assets/images/products/automatic-nipple-drinking-sytem.png', url: 'https://saikrishnapoultry.co.in/automatic-nipple-drinking-system-2/' },
        { name: 'Automatic Feeding Systems', cat: 'ec', catLabel: 'EC Farm', img: 'assets/images/products/Automaticfeedingsystems.png', url: 'https://saikrishnapoultry.co.in/automatic-feeding-systems/' },
        { name: 'Patent Feeding', cat: 'ec', catLabel: 'EC Farm', img: 'assets/images/products/patent-feeding.png', url: 'https://saikrishnapoultry.co.in/patent-feeding/' },
        { name: 'Box Fan', cat: 'ec', catLabel: 'EC Farm', img: 'assets/images/products/box-Fan.png', url: 'https://saikrishnapoultry.co.in/ventilation-and-cooling-systems/' },
        { name: 'Cone Fan', cat: 'ec', catLabel: 'EC Farm', img: 'assets/images/products/Cone-Fan.png', url: 'https://saikrishnapoultry.co.in/ventilation-and-cooling-systems-cone-fan/' },
        { name: 'Air Circulation', cat: 'ec', catLabel: 'EC Farm', img: 'assets/images/products/air-circulaion.png', url: 'https://saikrishnapoultry.co.in/air-circulation-fan-with-stand/' },
        { name: 'Controllers', cat: 'ec', catLabel: 'EC Farm', img: 'assets/images/products/controllers.png', url: 'https://saikrishnapoultry.co.in/environmental-control-systems/' },
        { name: 'Control Panel', cat: 'ec', catLabel: 'EC Farm', img: 'assets/images/products/control-panel.png', url: 'https://saikrishnapoultry.co.in/environmental-control-systems/' },
        { name: 'Diesel Brooder', cat: 'ec', catLabel: 'EC Farm', img: 'assets/images/products/diesel-brooder.png', url: 'https://saikrishnapoultry.co.in/diesel-brooder/' }
    ];

    // ===== FEATURED MARQUEE STRIP =====
    function initMarquee() {
        const track = document.getElementById('marqueeTrack');
        if (!track) return;
        const featured = [
            { name: 'Jumbo Drinker', cat: 'drinking', img: 'assets/images/products/jumbo-drinker.png' },
            { name: 'Patent Pan Feeder', cat: 'feeding', img: 'assets/images/products/Turbo-Feeder.png' },
            { name: 'Nipple Drinking Line', cat: 'ec', img: 'assets/images/products/automatic-nipple-drinking-sytem.png' },
            { name: 'Cone Fan (SCS 50)', cat: 'climate', img: 'assets/images/products/Cone-Fan.png' },
            { name: 'Cooling Pad System', cat: 'climate', img: 'assets/images/products/cooling-pad.png' },
            { name: 'Electric Brooder Deluxe', cat: 'brooding', img: 'assets/images/products/Electric-Brooder-with-Themostat-&-Fan.png' },
            { name: 'Diesel Brooder', cat: 'ec', img: 'assets/images/products/diesel-brooder.png' },
            { name: 'Egg Tray', cat: 'transport', img: 'assets/images/products/egg-tray.png' },
            { name: 'Chick Transport Box', cat: 'transport', img: 'assets/images/products/Chick-transport.png' },
            { name: 'Control Panel', cat: 'ec', img: 'assets/images/products/control-panel.png' }
        ];

        const cardsHtml = featured.map(item => `
            <a href="#solutions" class="machinery-moving-card" onclick="selectCategoryFromLink('${item.cat}')" title="${item.name}">
                <img src="${item.img}" alt="${item.name}" loading="lazy">
                <span class="machinery-moving-label">${item.name}</span>
            </a>
        `).join('');

        // Duplicate once so -50% transform loops seamlessly
        track.innerHTML = cardsHtml + cardsHtml;
    }

    // ===== PRODUCT CATALOG FILTER & SEARCH =====
    let currentCategory = 'all';
    let currentQuery = '';

    function renderProducts() {
        const grid = document.getElementById('products-grid');
        if (!grid) return;

        const q = currentQuery.trim().toLowerCase();
        const list = products.filter(p => {
            const catMatch = currentCategory === 'all' || p.cat === currentCategory;
            const textMatch = !q || p.name.toLowerCase().includes(q) || p.catLabel.toLowerCase().includes(q);
            return catMatch && textMatch;
        });

        if (list.length === 0) {
            grid.innerHTML = `
                <div class="col-12 text-center py-5">
                    <i class="fas fa-box-open fa-3x text-muted mb-3"></i>
                    <h5 class="text-navy">No matching equipment found</h5>
                    <p class="text-muted small">Try clearing your search or switching back to "All Products".</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = list.map(p => {
            const mediaHtml = p.img
                ? `<img src="${p.img}" alt="${p.name}" loading="lazy">`
                : `<div class="text-center text-crimson"><i class="fas ${p.fallbackIcon || 'fa-box'} fa-4x mb-2"></i><div class="small fw-semibold text-navy">SKPE Precision Gear</div></div>`;

            return `
                <div class="col-sm-6 col-md-4 col-lg-3">
                    <div class="product-card">
                        <div class="product-img-stage">
                            <span class="product-cat-badge">${p.catLabel}</span>
                            ${mediaHtml}
                        </div>
                        <div class="p-3 d-flex flex-column justify-content-between flex-grow-1">
                            <h6 class="fw-bold text-navy mb-3" style="min-height: 40px;">${p.name}</h6>
                            <div class="d-flex gap-2">
                                <a href="${p.url}" target="_blank" rel="noopener" class="btn btn-outline-primary btn-sm rounded-pill flex-grow-1 fw-semibold">
                                    Details <i class="fas fa-arrow-right ms-1"></i>
                                </a>
                                <button type="button" class="btn btn-primary btn-sm rounded-pill px-3" onclick="quickEnquire('${p.name.replace(/'/g, "\\'")}', '${p.catLabel}')" title="Quick Enquire">
                                    <i class="fas fa-paper-plane"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    window.filterProducts = function (cat, btn) {
        currentCategory = cat;
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        renderProducts();
    };

    window.searchProducts = function (val) {
        currentQuery = val || '';
        renderProducts();
    };

    window.selectCategoryFromLink = function (cat) {
        const btn = document.querySelector(`.tab-btn[data-cat="${cat}"]`);
        window.filterProducts(cat, btn);
    };

    window.filterByHash = function (cat) {
        window.selectCategoryFromLink(cat);
    };

    window.quickEnquire = function (productName, catLabel) {
        const msgEl = document.getElementById('fmessage');
        const selEl = document.getElementById('fproduct');
        if (msgEl) {
            msgEl.value = `Interested in ${productName} (${catLabel}). Please share pricing and availability.`;
        }
        if (selEl) {
            for (const opt of selEl.options) {
                if (opt.text.toLowerCase().includes(catLabel.toLowerCase())) {
                    selEl.value = opt.value || opt.text;
                    break;
                }
            }
        }
        const enquiryEl = document.getElementById('enquiry');
        if (enquiryEl) {
            enquiryEl.scrollIntoView({ behavior: 'smooth' });
        }
    };

    // ===== MAIN PAGE VIDEOS (5 Verified Sai Krishna Videos + Interactive Showcase Reel) =====
    const skpeVideos = [
        {
            type: 'youtube',
            id: '_a-vyjWBnjQ',
            badge: 'Featured Showcase · HyBiz TV HD',
            tag: 'Factory & Products',
            title: 'Sai Krishna Poultry Equipments | Poultry Drinkers, Poultry Feeders, Egg Tray Manufacturing',
            desc: 'Manufacturing walkthrough & flagship SKPE drinkers, feeders, and egg trays.'
        },
        {
            type: 'youtube',
            id: 'lIcerHPvapk',
            badge: 'Product Feature · HyBiz TV HD',
            tag: 'Feeding Equipment',
            title: 'Poultry Feeding Equipment Manufacturer — Sai Krishna Poultry Equipments',
            desc: 'Overview of SKPE feeding equipment engineered for Indian poultry farms.'
        },
        {
            type: 'youtube',
            id: 'ND3bGH72VPs',
            badge: 'Exhibition · Kolkata Poultry Fair',
            tag: 'Trade Fair 2019',
            title: "Sai Krishna Poultry Equipment's | Kolkata International Poultry Fair",
            desc: 'Live stall highlights and equipment display at the Kolkata International Poultry Fair.'
        },
        {
            type: 'youtube',
            id: '3sxYFGnaLFc',
            badge: 'Exhibition · Poultry India Hyderabad',
            tag: 'Poultry India Expo',
            title: 'Sai Krishna Plastic Industries | Poultry India Exhibition',
            desc: 'Showcasing innovative plastic poultry equipment at Poultry India, Hyderabad.'
        },
        {
            type: 'youtube',
            id: 'SCDQzu80jik',
            badge: 'Leadership Interview · HyBiz TV HD',
            tag: 'Partner Spotlight',
            title: 'Mr. Santosh Kumar, Partner — Sai Krishna Plastic Industries',
            desc: 'Insights on quality manufacturing, dealer growth, and farmer-first service.'
        },
        {
            type: 'reel',
            id: 'skpe-interactive-reel',
            badge: 'Interactive HD Reel · Offline Ready',
            tag: 'EC & Farm Tour',
            title: 'SKPE 30-Year Journey & EC Farm Installations Reel',
            desc: 'Animated motion reel of Sai Krishna facilities, EC farms, drinkers, feeders & climate control.',
            thumb: 'assets/images/ec-farm-complete.jpg'
        }
    ];

    let activeVideoIndex = 0;
    let reelTimer = null;

    function getThumb(v) {
        return v.type === 'youtube'
            ? `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`
            : v.thumb;
    }

    function stopReelLoop() {
        if (reelTimer) {
            clearInterval(reelTimer);
            reelTimer = null;
        }
    }

    function startReelPlayer(container) {
        stopReelLoop();
        const slides = [
            { img: 'assets/images/hero-poultry-farm.jpg', caption: 'Since 1994 · Powering Poultry Farms Across India' },
            { img: 'assets/images/ec-farm-complete.jpg', caption: '50+ EC Farms Installed Across Telangana & AP' },
            { img: 'assets/images/ec-farm-nipple-birds.jpg', caption: 'Automatic Nipple Drinking Systems — Healthy Birds' },
            { img: 'assets/images/ec-farm-auto-feeding.jpg', caption: 'Auto Pan Feeding Systems — Zero Wastage' },
            { img: 'assets/images/factory-production-floor.jpg', caption: 'Kondapur & Karimnagar Injection Molding Factories' }
        ];

        let idx = 0;
        container.innerHTML = `
            <div class="position-relative w-100 h-100 bg-black overflow-hidden">
                <img id="reelImg" src="${slides[0].img}" alt="${slides[0].caption}" class="w-100 h-100" style="object-fit: cover; transition: opacity 0.6s ease, transform 4s ease; transform: scale(1.04);">
                <div style="position:absolute;inset:0;background:linear-gradient(to top, rgba(2,26,66,0.92) 0%, transparent 55%);display:flex;flex-direction:column;justify-content:flex-end;padding:24px;">
                    <span class="badge bg-warning text-dark align-self-start mb-2"><i class="fas fa-film me-1"></i> SKPE LIVE SHOWCASE REEL</span>
                    <h5 id="reelCaption" class="text-white fw-bold mb-1">${slides[0].caption}</h5>
                    <div class="d-flex align-items-center gap-2 mt-2">
                        <div class="progress flex-grow-1" style="height: 5px; background: rgba(255,255,255,0.2);">
                            <div id="reelProgress" class="progress-bar bg-warning" style="width: 20%; transition: width 0.5s ease;"></div>
                        </div>
                        <small id="reelCounter" class="text-warning fw-bold">1 / ${slides.length}</small>
                    </div>
                </div>
            </div>
        `;

        reelTimer = setInterval(() => {
            const imgEl = document.getElementById('reelImg');
            const capEl = document.getElementById('reelCaption');
            const progEl = document.getElementById('reelProgress');
            const cntEl = document.getElementById('reelCounter');
            if (!imgEl) {
                stopReelLoop();
                return;
            }
            idx = (idx + 1) % slides.length;
            imgEl.style.opacity = '0.3';
            setTimeout(() => {
                if (!document.getElementById('reelImg')) return;
                imgEl.src = slides[idx].img;
                capEl.textContent = slides[idx].caption;
                progEl.style.width = `${((idx + 1) / slides.length) * 100}%`;
                cntEl.textContent = `${idx + 1} / ${slides.length}`;
                imgEl.style.opacity = '1';
            }, 250);
        }, 3200);
    }

    function renderVideoStage(index, autoplay) {
        const stage = document.getElementById('mainVideoStage');
        if (!stage) return;
        const v = skpeVideos[index] || skpeVideos[0];
        activeVideoIndex = index;

        document.getElementById('activeVideoBadge').textContent = v.badge;
        document.getElementById('activeVideoTitle').textContent = v.title;
        document.getElementById('activeVideoDesc').textContent = v.desc;
        const extLink = document.getElementById('activeVideoExternal');
        if (extLink) {
            if (v.type === 'youtube') {
                extLink.href = `https://www.youtube.com/watch?v=${v.id}`;
                extLink.classList.remove('d-none');
            } else {
                extLink.classList.add('d-none');
            }
        }

        // Update playlist active state
        document.querySelectorAll('.video-playlist-card').forEach((el, idx) => {
            el.classList.toggle('active', idx === index);
        });

        stopReelLoop();

        if (v.type === 'reel') {
            startReelPlayer(stage);
            return;
        }

        const isHttp = window.location.protocol === 'http:' || window.location.protocol === 'https:';
        if (isHttp) {
            const autoParam = autoplay ? '&autoplay=1' : '';
            stage.innerHTML = `
                <iframe
                    src="https://www.youtube.com/embed/${v.id}?rel=0${autoParam}"
                    title="${v.title}"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerpolicy="strict-origin-when-cross-origin"
                    allowfullscreen>
                </iframe>
            `;
        } else {
            // Graceful preview card when opened via local file:// protocol
            stage.innerHTML = `
                <div class="position-relative w-100 h-100 bg-black">
                    <img src="${getThumb(v)}" alt="${v.title}" class="w-100 h-100" style="object-fit: cover; opacity: 0.72;">
                    <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;text-align:center;background:rgba(2,26,66,0.45);">
                        <a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener" class="btn btn-danger btn-lg rounded-pill px-4 fw-bold shadow mb-2">
                            <i class="fab fa-youtube me-2"></i>Watch Video on YouTube
                        </a>
                        <button type="button" class="btn btn-warning btn-sm rounded-pill px-3 fw-bold" onclick="selectVideo(${skpeVideos.length - 1}, true)">
                            <i class="fas fa-film me-1"></i>Or Play Offline Motion Reel
                        </button>
                    </div>
                </div>
            `;
        }
    }

    function initVideos() {
        const playlist = document.getElementById('videoPlaylist');
        const grid = document.getElementById('videoCardsGrid');
        if (!playlist || !grid) return;

        playlist.innerHTML = skpeVideos.map((v, idx) => `
            <button type="button" class="video-playlist-card ${idx === 0 ? 'active' : ''}" onclick="selectVideo(${idx}, true)">
                <div class="video-thumb-wrap">
                    <img src="${getThumb(v)}" alt="${v.title}" loading="lazy">
                    <div class="video-thumb-play"><i class="fas fa-play"></i></div>
                </div>
                <div class="overflow-hidden">
                    <span class="badge bg-warning text-dark mb-1" style="font-size: 10px;">${v.tag}</span>
                    <div class="fw-semibold small text-white text-truncate">${v.title}</div>
                    <div class="text-white-50" style="font-size: 11px;">${v.badge}</div>
                </div>
            </button>
        `).join('');

        grid.innerHTML = skpeVideos.map((v, idx) => `
            <div class="col-md-6 col-lg-4">
                <div class="video-grid-card">
                    <div class="video-grid-thumb" onclick="openVideoByIndex(${idx})">
                        <img src="${getThumb(v)}" alt="${v.title}" loading="lazy">
                        <span class="badge bg-danger position-absolute top-0 start-0 m-2">${v.tag}</span>
                        <div class="video-grid-play-btn"><i class="fas fa-play ms-1"></i></div>
                    </div>
                    <div class="p-3 d-flex flex-column justify-content-between flex-grow-1">
                        <div>
                            <h6 class="text-white fw-bold mb-1">${v.title}</h6>
                            <p class="text-white-50 small mb-3">${v.desc}</p>
                        </div>
                        <div class="d-flex justify-content-between align-items-center">
                            <button type="button" class="btn btn-warning btn-sm rounded-pill px-3" onclick="selectVideo(${idx}, true); document.getElementById('videos').scrollIntoView({behavior:'smooth'});">
                                <i class="fas fa-play me-1"></i> Play Here
                            </button>
                            ${v.type === 'youtube'
                                ? `<a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener" class="text-white-50 small text-decoration-none"><i class="fab fa-youtube text-danger me-1"></i>YouTube</a>`
                                : `<span class="text-warning small fw-semibold"><i class="fas fa-film me-1"></i>Built-in Reel</span>`
                            }
                        </div>
                    </div>
                </div>
            </div>
        `).join('');

        renderVideoStage(0, false);
    }

    window.selectVideo = function (idx, autoplay) {
        renderVideoStage(idx, autoplay);
    };

    window.openVideoByIndex = function (idx) {
        activeVideoIndex = idx;
        window.openActiveVideoModal();
    };

    window.openActiveVideoModal = function () {
        const v = skpeVideos[activeVideoIndex] || skpeVideos[0];
        const modalEl = document.getElementById('videoModal');
        const titleEl = document.getElementById('videoModalTitle');
        const stageEl = document.getElementById('modalVideoStage');
        if (!modalEl || !stageEl) return;

        titleEl.innerHTML = `<i class="fas fa-play-circle text-danger"></i> ${v.title}`;

        if (v.type === 'reel') {
            startReelPlayer(stageEl);
        } else {
            const isHttp = window.location.protocol === 'http:' || window.location.protocol === 'https:';
            if (isHttp) {
                stageEl.innerHTML = `
                    <iframe
                        src="https://www.youtube.com/embed/${v.id}?rel=0&autoplay=1"
                        title="${v.title}"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerpolicy="strict-origin-when-cross-origin"
                        allowfullscreen>
                    </iframe>
                `;
            } else {
                stageEl.innerHTML = `
                    <div class="d-flex flex-column align-items-center justify-content-center h-100 bg-black text-center p-4">
                        <img src="${getThumb(v)}" alt="${v.title}" class="rounded mb-3" style="max-height: 220px;">
                        <a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener" class="btn btn-danger rounded-pill px-4 fw-bold">
                            <i class="fab fa-youtube me-2"></i>Watch on YouTube
                        </a>
                    </div>
                `;
            }
        }

        const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
        modal.show();
    };

    // Clear modal iframe on close
    document.addEventListener('DOMContentLoaded', () => {
        const modalEl = document.getElementById('videoModal');
        if (modalEl) {
            modalEl.addEventListener('hidden.bs.modal', () => {
                const stageEl = document.getElementById('modalVideoStage');
                if (stageEl) stageEl.innerHTML = '';
            });
        }
    });

    // ===== SCROLL REVEAL & ANIMATED COUNTERS =====
    function initScrollEffects() {
        const navbar = document.getElementById('mainNavbar');
        const backTop = document.getElementById('backToTop');

        window.addEventListener('scroll', () => {
            const y = window.scrollY;
            if (navbar) navbar.classList.toggle('scrolled', y > 80);
            if (backTop) backTop.classList.toggle('show', y > 350);
        });

        // Close mobile collapse on nav link click
        document.querySelectorAll('#navbarCollapse .nav-link').forEach(link => {
            link.addEventListener('click', () => {
                const collapseEl = document.getElementById('navbarCollapse');
                if (collapseEl && collapseEl.classList.contains('show')) {
                    bootstrap.Collapse.getOrCreateInstance(collapseEl).hide();
                }
            });
        });

        // Reveal observer
        const revealObs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

        // Counter animation
        const counterObs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                const target = parseInt(el.dataset.target, 10);
                if (!target) return;
                let current = 0;
                const step = Math.max(1, Math.ceil(target / 45));
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        el.textContent = target;
                        clearInterval(timer);
                    } else {
                        el.textContent = current;
                    }
                }, 28);
                counterObs.unobserve(el);
            });
        }, { threshold: 0.4 });

        document.querySelectorAll('.counter').forEach(el => counterObs.observe(el));
    }

    // ===== FORM HANDLERS (Preserving SKPE validation & WhatsApp flow) =====
    function isValidIndianMobile(phone) {
        return /^[6-9]\d{9}$/.test(phone);
    }

    window.resetForm = function (bodyId, successId) {
        document.getElementById(bodyId).classList.remove('d-none');
        document.getElementById(successId).classList.add('d-none');
    };

    window.submitEnquiry = function () {
        const name = document.getElementById('fname').value.trim();
        const phone = document.getElementById('fphone').value.trim();
        const product = document.getElementById('fproduct').value;
        const city = document.getElementById('fcity').value.trim();
        const message = document.getElementById('fmessage').value.trim();

        if (!name || !phone) {
            alert('Please fill in your name and phone number.');
            return;
        }
        if (!isValidIndianMobile(phone)) {
            alert('Please enter a valid 10-digit Indian mobile number.');
            return;
        }

        document.getElementById('enquiry-form-body').classList.add('d-none');
        document.getElementById('form-success').classList.remove('d-none');

        const details = [
            `Hi, I'm ${name} (${phone})`,
            city ? `from ${city}` : '',
            product ? `Interested in: ${product}.` : `I'm interested in your poultry equipment.`,
            message ? `Details: ${message}` : ''
        ].filter(Boolean).join(' ');

        setTimeout(() => {
            window.open(`https://wa.me/919246659508?text=${encodeURIComponent(details)}`, '_blank', 'noopener');
        }, 700);
    };

    window.submitDealer = function () {
        const name = document.getElementById('dname').value.trim();
        const phone = document.getElementById('dphone').value.trim();
        const city = document.getElementById('dcity').value.trim();
        const biz = document.getElementById('dbiz').value.trim();

        if (!name || !phone || !city) {
            alert('Please fill in Name, Phone and City.');
            return;
        }
        if (!isValidIndianMobile(phone)) {
            alert('Please enter a valid 10-digit mobile number.');
            return;
        }

        document.getElementById('dealer-form-body').classList.add('d-none');
        document.getElementById('dealer-success').classList.remove('d-none');

        const msg = `Hi, I'm ${name} from ${city} (${phone}).${biz ? ' Business: ' + biz + '.' : ''} I'm interested in becoming an SKPE authorised dealer.`;
        setTimeout(() => {
            window.open(`https://wa.me/919246659508?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
        }, 700);
    };

    window.submitEC = function () {
        const name = document.getElementById('ecname').value.trim();
        const phone = document.getElementById('ecphone').value.trim();
        const loc = document.getElementById('eclocation').value.trim();
        const equip = document.getElementById('ecequip').value;

        if (!name || !phone) {
            alert('Please fill in your name and phone number.');
            return;
        }
        if (!isValidIndianMobile(phone)) {
            alert('Please enter a valid 10-digit mobile number.');
            return;
        }

        document.getElementById('ec-form-body').classList.add('d-none');
        document.getElementById('ec-success').classList.remove('d-none');

        const msg = `Hi, I'm ${name}${loc ? ' from ' + loc : ''} (${phone}). I have an EC farm and need: ${equip || 'EC equipment'}. Please contact me.`;
        setTimeout(() => {
            window.open(`https://wa.me/919246659508?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
        }, 700);
    };

    // ===== BOOT =====
    document.addEventListener('DOMContentLoaded', () => {
        initMarquee();
        renderProducts();
        initVideos();
        initScrollEffects();
    });
})();
