document.addEventListener('DOMContentLoaded', () => {
    // 1. Hero Stamp Animation
    const bigStamp = document.getElementById('big-stamp');
    if (bigStamp) {
        setTimeout(() => {
            bigStamp.classList.add('stamped');
        }, 500);
    }

    // 2. News Category Toggling
    const categoryButtons = document.querySelectorAll('.category-btn');
    const newsCards = document.querySelectorAll('.news-card');

    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            const category = button.getAttribute('data-category');

            // Update active button state
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Filter news cards
            newsCards.forEach(card => {
                if (card.getAttribute('data-category') === category) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // 3. Current Year in Footer
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 4. Smooth Scrolling for Navigation Links (native browser behavior is already set in CSS, but this ensures compatibility)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Offset for sticky header
                    behavior: 'smooth'
                });
            }
        });
    });

    // 5. Hamburger Menu Logic
    const hamburger = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Cierra el menú cuando se hace clic en un enlace (para mobile)
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // 6. Dynamic News Expansion
    // Datos simulados para demostración (esto vendría de una DB o CMS en el futuro)
    const newsContent = {
        'Reforma Educativa en Debate': {
            author: 'Por Redacción Política',
            body: 'El día de hoy se presentaron en el congreso una serie de medidas que buscan reestructurar la educación básica. Estas reformas han despertado debates en diversos sectores, subrayando la importancia de adaptar la enseñanza a las nuevas tecnologías y metodologías.'
        },
        'Juventud y Política Local': {
            author: 'Por Ana Gómez',
            body: 'La participación de los jóvenes ha sido fundamental en los últimos cabildos. Distintas agrupaciones han propuesto ordenanzas para el desarrollo cultural y sustentable de las comunidades, demostrando un compromiso cívico sin precedentes.'
        },
        'Cumbre Climática Global': {
            author: 'Por Equipo Internacional',
            body: 'Más de 50 delegaciones acordaron reducir sus emisiones de carbono en un 30% adicional para el próximo decenio. Líderes juveniles de todo el mundo tuvieron una participación destacada en la firma de este convenio histórico.'
        },
        'Nuevas Alianzas Comerciales': {
            author: 'Por Carlos Mendoza',
            body: 'Los recientes acuerdos han abierto las fronteras para un intercambio comercial más fluido. Se espera que esto fomente no solo la economía regional, sino el intercambio cultural entre las naciones involucradas.'
        },
        '¿Hacia dónde va la democracia?': {
            author: 'Por Editorial',
            body: 'Vivimos tiempos de cambios profundos donde la democracia representativa está siendo cuestionada. Los nuevos líderes se enfrentan al reto de escuchar una ciudadanía cada vez más informada y exigente.'
        },
        'El Poder de la Palabra': {
            author: 'Por Luisa Fernández',
            body: 'El debate crítico es la esencia de toda sociedad libre. A través de la palabra no solo expresamos ideas, sino que moldeamos la realidad y tendemos puentes hacia el entendimiento mutuo.'
        }
    };

    const newsGridCards = document.querySelectorAll('.news-card');

    newsGridCards.forEach(card => {
        // Enlazar evento solo al botón de "Leer más" o a toda la tarjeta
        const readMoreBtn = card.querySelector('.read-more');

        if (readMoreBtn) {
            readMoreBtn.addEventListener('click', function (e) {
                e.preventDefault();

                // Evitar que actúe sobre múltiples noticias; cerramos las demás
                const isActive = card.classList.contains('active');
                newsGridCards.forEach(c => c.classList.remove('active'));

                if (!isActive) {
                    card.classList.add('active');

                    // Verificar si ya se inyectó el contenido
                    if (!card.querySelector('.news-detail')) {
                        const title = card.querySelector('.news-title').textContent.trim();
                        const contentData = newsContent[title] || { author: 'Por Redacción', body: 'Contenido completo no disponible en este momento. Vuelva más tarde.' };

                        const detailDiv = document.createElement('div');
                        detailDiv.className = 'news-detail';
                        detailDiv.innerHTML = `
                            <div class="news-author">${contentData.author}</div>
                            <div class="news-body">${contentData.body}</div>
                            <button class="close-news-btn">Cerrar Noticia</button>
                        `;

                        card.querySelector('.news-content').appendChild(detailDiv);

                        // Lógica del botón de cerrar
                        detailDiv.querySelector('.close-news-btn').addEventListener('click', (ev) => {
                            ev.stopPropagation(); // Evitar disparo accidental
                            card.classList.remove('active');
                        });
                    }
                }
            });
        }
    });

});
