// ─── SAMPLE DATA ───
const featuredClasses = [
  {
    id: 1,
    title: "A/L Mathematics",
    teacher: "Mr. K. Karunaratne",
    location: "Colombo 3",
    rating: 4.9,
    reviews: 82,
    price: "LKR 3,500",
    age: "Grade 12-13",
    category: "academic",
    color: "#0D9488"
  },
  {
    id: 2,
    title: "O/L Science",
    teacher: "Ms. R. Perera",
    location: "Nugegoda",
    rating: 4.8,
    reviews: 64,
    price: "LKR 2,800",
    age: "Grade 10-11",
    category: "academic",
    color: "#0F2044"
  },
  {
    id: 3,
    title: "Piano for Beginners",
    teacher: "Ms. N. Fernando",
    location: "Colombo 5",
    rating: 5.0,
    reviews: 38,
    price: "LKR 4,000",
    age: "Ages 6-15",
    category: "arts",
    color: "#F59E0B"
  },
  {
    id: 4,
    title: "Python Programming",
    teacher: "Mr. A. Jayasinghe",
    location: "Online",
    rating: 4.8,
    reviews: 51,
    price: "LKR 2,500",
    age: "Ages 13+",
    category: "tech",
    color: "#7C3AED"
  },
  {
    id: 5,
    title: "English Literature A/L",
    teacher: "Ms. P. Wijesinghe",
    location: "Kandy",
    rating: 4.7,
    reviews: 44,
    price: "LKR 3,000",
    age: "Grade 12-13",
    category: "language",
    color: "#F43F5E"
  },
  {
    id: 6,
    title: "Football Coaching",
    teacher: "Coach D. Bandara",
    location: "Galle",
    rating: 4.9,
    reviews: 29,
    price: "LKR 2,000",
    age: "Ages 8-16",
    category: "sports",
    color: "#059669"
  },
];

// ─── RENDER FEATURED CLASSES ───
function renderFeaturedClasses() {
  const container = document.getElementById('featuredClasses');
  if (!container) return;

  container.innerHTML = featuredClasses.map(cls => `
    <div class="class-card" onclick="window.location='pages/classes.html?id=${cls.id}'">
      <div class="class-card-top" style="background:${cls.color}">
        <span>${cls.age}</span>
        <span>⭐ ${cls.rating} (${cls.reviews})</span>
      </div>
      <div class="class-card-body">
        <div class="class-card-title">${cls.title}</div>
        <div class="class-card-teacher">👨‍🏫 ${cls.teacher}</div>
        <div class="class-card-meta">
          <span>📍 ${cls.location}</span>
        </div>
        <div class="class-card-footer">
          <div class="class-price">${cls.price}/mo</div>
          <button class="class-enroll" onclick="event.stopPropagation()">Enroll Now</button>
        </div>
      </div>
    </div>
  `).join('');
}

// ─── SEARCH ───
function searchClasses() {
  const query = document.getElementById('searchInput')?.value || '';
  const location = document.getElementById('locationSelect')?.value || '';
  const params = new URLSearchParams();
  if (query) params.set('q', query);
  if (location) params.set('location', location);
  window.location.href = `pages/classes.html?${params.toString()}`;
}

// Allow Enter key in search
document.addEventListener('DOMContentLoaded', () => {
  renderFeaturedClasses();

  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') searchClasses();
    });
  }
});

// ─── MOBILE MENU ───
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  menu.classList.toggle('open');
}
