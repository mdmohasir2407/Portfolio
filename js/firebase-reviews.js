// ==========================================
// Portfolio 2026 - Firebase Reviews Module
// ==========================================

        import { db } from './js/firebase-config.js';
        import { collection, onSnapshot, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

        // Initialize real-time listener for reviews
        const track = document.getElementById('reviews-track');
        const clientsCounter = document.getElementById('clients-counter');
        const badge = document.querySelector('.clients-completed-badge span');
        let reviewsSwiperInstance = null;

        if (track) {
            onSnapshot(collection(db, "reviews"), (snapshot) => {
                const allReviews = [];
                snapshot.forEach((doc) => {
                    allReviews.push({ id: doc.id, ...doc.data() });
                });

                // Sort by timestamp if available (newest first)
                allReviews.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

                // Update clients counter dynamically
                if (clientsCounter) {
                    clientsCounter.setAttribute('data-target', allReviews.length);
                    clientsCounter.textContent = allReviews.length; // Update immediately
                }
                // Update badge text
                if (badge) {
                    badge.innerHTML = '<i class="fas fa-check-circle"></i> ' + allReviews.length + ' Projects Completed Successfully';
                }

                function createReviewCard(review) {
                    const rating = review.rating || 5;
                    const avatar = review.avatar || review.name.charAt(0).toUpperCase();
                    return `
                <div class="swiper-slide">
                    <div class="review-card">
                        <i class="fas fa-quote-right review-quote-icon"></i>
                        <div class="review-card-header">
                            <div class="review-avatar">${avatar}</div>
                            <div class="review-author-info">
                                <h4>${review.name}</h4>
                                <span>${review.date}</span>
                            </div>
                        </div>
                        <div class="review-stars">
                            ${'<i class="fas fa-star"></i>'.repeat(rating)}${'<i class="far fa-star"></i>'.repeat(5 - rating)}
                        </div>
                        <p class="review-text">"${review.text}"</p>
                        <span class="review-service-tag"><i class="fas fa-briefcase"></i> ${review.service}</span>
                    </div>
                </div>`;
                }

                // Ensure we have enough reviews to loop flawlessly (Swiper needs a few slides for infinite loop)
                let displayReviews = [...allReviews];
                if (allReviews.length > 0 && allReviews.length < 4) {
                    while (displayReviews.length < 4) {
                        displayReviews = [...displayReviews, ...allReviews];
                    }
                }

                const reviewsHTML = displayReviews.map(createReviewCard).join('');
                track.innerHTML = reviewsHTML || '<p style="color:var(--secondary-text-color); margin-left: 2rem;">No reviews yet.</p>';

                // Initialize or Update Swiper
                if (reviewsSwiperInstance) {
                    reviewsSwiperInstance.destroy(true, true);
                }

                if (displayReviews.length > 0) {
                    reviewsSwiperInstance = new Swiper('.reviews-swiper', {
                        slidesPerView: 'auto',
                        centeredSlides: true,
                        spaceBetween: 30,
                        speed: 800, // Smooth 0.8s transition effect
                        loop: true, // Always loop now since we guarantee enough slides
                        autoplay: {
                            delay: 5000,
                            disableOnInteraction: false,
                        },
                        navigation: {
                            nextEl: '.swiper-button-next',
                            prevEl: '.swiper-button-prev',
                        },
                        breakpoints: {
                            320: {
                                spaceBetween: 15 // Smaller gap on mobile to allow peeking
                            },
                            768: {
                                spaceBetween: 30 // Desktop gap
                            }
                        },
                        grabCursor: true
                    });
                }

            }, (error) => {
                console.error("Error fetching reviews:", error);
            });
        }

        // Contact form submission is handled in main.js (setupContactForm) via FormSubmit.co.
