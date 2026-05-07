document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileBtn && navMenu) {
        mobileBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileBtn.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // 2. Fetch Data and Render
    const fetchAndRender = async () => {
        try {
            const response = await fetch('data.json');
            const data = await response.json();
            
            const currentPath = window.location.pathname;

            if (currentPath.includes('wireless.html')) {
                renderProducts(data.products, 'wireless');
            } else if (currentPath.includes('wired.html')) {
                renderProducts(data.products, 'wired');
            } else if (currentPath.includes('product.html')) {
                renderProductDetails(data.products);
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    const renderProducts = (products, category) => {
        const container = document.getElementById('products-container');
        if (!container) return;

        container.innerHTML = '';
        
        for (const [id, product] of Object.entries(products)) {
            if (product.category === category) {
                const card = `
                    <div class="card product-card">
                        <div class="product-img-wrapper">
                            <img src="${product.img}" alt="${product.title}" class="product-img">
                        </div>
                        <div class="product-content">
                            <h3 class="product-title">${product.title}</h3>
                            <p class="product-desc">${product.desc}</p>
                            <a href="product.html?id=${id}" class="btn btn-outline btn-full">View Details</a>
                        </div>
                    </div>
                `;
                container.innerHTML += card;
            }
        }
    };

    const renderProductDetails = (products) => {
        const urlParams = new URLSearchParams(window.location.search);
        const id = urlParams.get('id');

        const product = products[id];
        
        if (!product) {
            document.getElementById('product-details-container').innerHTML = '<div class="container" style="padding: 100px 0; text-align: center;"><h2>Product Not Found</h2><a href="index.html" class="btn btn-primary" style="margin-top: 20px;">Back to Home</a></div>';
            return;
        }

        // Set Title
        document.title = `${product.title} | Rivokontrol`;
        document.getElementById('pd-title').textContent = product.title;
        document.getElementById('pd-desc').textContent = product.desc;
        document.getElementById('pd-img').src = product.img;
        document.getElementById('pd-img').alt = product.title;

        // Set Overview
        const pdOverview = document.getElementById('pd-overview');
        if (pdOverview) {
            pdOverview.innerHTML = `
                <p style="margin-bottom: 1.5rem; color: var(--text-secondary); line-height: 1.8; font-size: 1.05rem;">${product.desc}</p>
                <p style="color: var(--text-secondary); line-height: 1.8; font-size: 1.05rem; margin-bottom: 1.5rem;">This professional-grade driver is meticulously engineered to provide industry-leading stability and integration capabilities for modern lighting networks. By ensuring a high power factor and an ultra-low flicker index, it guarantees both absolute energy efficiency and supreme visual comfort, perfectly aligning with modern Human Centric Lighting (HCL) standards.</p>
                <p style="color: var(--text-secondary); line-height: 1.8; font-size: 1.05rem; margin-bottom: 2rem;">Designed with installers in mind, the unit features an optimized terminal block layout for rapid daisy-chaining and secure strain relief, drastically reducing on-site commissioning time. The ruggedized thermal casing guarantees an extended operational lifespan even in continuous high-load commercial environments.</p>
                
                <div style="margin-bottom: 2rem; padding: 1.5rem; background: var(--bg-tertiary); border-radius: var(--border-radius-sm); border-left: 3px solid var(--accent-gold);">
                    <h4 style="margin-bottom: 0.5rem; color: var(--accent-primary); font-family: 'Poppins', sans-serif;">Advanced Thermal Management</h4>
                    <p style="font-size: 0.95rem; color: var(--text-secondary); margin-bottom: 0;">Equipped with sophisticated internal temperature monitoring to prevent thermal runaway. Automatically throttles output current gracefully before critical thresholds are reached to protect both the driver and the LED light engine.</p>
                </div>

                <div style="padding: 1.5rem; background: var(--bg-tertiary); border-radius: var(--border-radius-sm); border-left: 3px solid var(--accent-gold);">
                    <h4 style="margin-bottom: 0.5rem; color: var(--accent-primary); font-family: 'Poppins', sans-serif;">Quality Assurance & Compliance</h4>
                    <p style="font-size: 0.95rem; color: var(--text-secondary); margin-bottom: 0;">Rigorously tested and verified for long-term operational performance under continuous commercial load. Fully compliant with CE, RoHS, ENEC, and relevant global smart lighting interoperability standards.</p>
                </div>
            `;
        }

        // Render Features
        const featuresContainer = document.getElementById('pd-features');
        if(featuresContainer) {
            featuresContainer.innerHTML = '';
            product.features.forEach(feature => {
                featuresContainer.innerHTML += `<li><i class="fas fa-check-circle"></i> ${feature}</li>`;
            });
        }

        // Render Specs
        const specsContainer = document.getElementById('pd-specs');
        if(specsContainer) {
            specsContainer.innerHTML = '';
            for (const [key, value] of Object.entries(product.specs)) {
                specsContainer.innerHTML += `<tr><th>${key}</th><td>${value}</td></tr>`;
            }
        }

        // Render Apps
        const appsContainer = document.getElementById('pd-apps');
        if(appsContainer) {
            appsContainer.innerHTML = '';
            product.apps.forEach(app => {
                appsContainer.innerHTML += `<li><i class="fas fa-bullseye"></i> ${app}</li>`;
            });
        }
    };

    fetchAndRender();

    // Contact Form Logic (API Integration)
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            
            // Gather form data
            const productSelect = document.getElementById('product');
            const formData = {
                name: document.getElementById('name').value,
                company: document.getElementById('company').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                product: productSelect ? productSelect.options[productSelect.selectedIndex].text : 'N/A',
                message: document.getElementById('message').value
            };
            
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            btn.disabled = true;
            
            try {
                const response = await fetch('http://localhost:3000/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });
                
                const result = await response.json();
                
                if (result.success) {
                    btn.innerHTML = '<i class="fas fa-check"></i> Message Sent Successfully';
                    btn.style.background = '#10b981';
                    btn.style.borderColor = '#10b981';
                    btn.style.color = '#fff';
                    form.reset();
                } else {
                    throw new Error(result.error || 'Failed to send message');
                }
            } catch (error) {
                console.error('Error:', error);
                btn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Error Sending';
                btn.style.background = '#e60000';
                btn.style.borderColor = '#e60000';
                btn.style.color = '#fff';
            } finally {
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = '';
                    btn.style.borderColor = '';
                    btn.style.color = '';
                    btn.disabled = false;
                }, 4000);
            }
        });
    }
});
