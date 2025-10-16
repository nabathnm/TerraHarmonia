// News carousel functionality
let currentSlide = 0;
const carousel = document.getElementById("newsCarousel");
const cards = document.querySelectorAll(".news-card");
const totalCards = cards.length;
const cardWidth = 340 + 32; // card width + gap
const visibleCards = Math.floor(window.innerWidth / cardWidth);
const maxSlide = Math.max(0, totalCards - visibleCards);

function slideNews(direction) {
	currentSlide += direction;

	if (currentSlide < 0) {
		currentSlide = 0;
	} else if (currentSlide > maxSlide) {
		currentSlide = maxSlide;
	}

	const translateX = -currentSlide * cardWidth;
	carousel.style.transform = `translateX(${translateX}px)`;
}

// Auto-slide functionality
let autoSlideInterval = setInterval(() => {
	if (currentSlide >= maxSlide) {
		currentSlide = -1;
	}
	slideNews(1);
}, 4000);

// Pause auto-slide on hover
carousel.addEventListener("mouseenter", () => {
	clearInterval(autoSlideInterval);
});

carousel.addEventListener("mouseleave", () => {
	autoSlideInterval = setInterval(() => {
		if (currentSlide >= maxSlide) {
			currentSlide = -1;
		}
		slideNews(1);
	}, 4000);
});

// Responsive handling
window.addEventListener("resize", () => {
	const newVisibleCards = Math.floor(window.innerWidth / cardWidth);
	const newMaxSlide = Math.max(0, totalCards - newVisibleCards);

	if (currentSlide > newMaxSlide) {
		currentSlide = newMaxSlide;
		const translateX = -currentSlide * cardWidth;
		carousel.style.transform = `translateX(${translateX}px)`;
	}
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
	anchor.addEventListener("click", function (e) {
		e.preventDefault();
		const target = document.querySelector(this.getAttribute("href"));
		if (target) {
			target.scrollIntoView({
				behavior: "smooth",
				block: "start",
			});
		}
	});
});
