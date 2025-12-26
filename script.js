console.log("INDIAVERSE Loaded Successfully");
const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".img-card");

if(searchInput){
  searchInput.addEventListener("keyup", () => {
    const value = searchInput.value.toLowerCase();

    cards.forEach(card => {
      const text = card.innerText.toLowerCase();
      card.style.display = text.includes(value) ? "block" : "none";
    });
  });
}
const slides = document.querySelectorAll('.hero-slide');
let index = 0;

setInterval(() => {
  slides[index].classList.remove('active');
  index = (index + 1) % slides.length;
  slides[index].classList.add('active');
}, 5000); // 5 seconds per image (slow)

const circleItems = document.querySelectorAll('.circle-item');

const circleObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('show');
    }
  });
},{ threshold:0.3 });

circleItems.forEach(item => circleObserver.observe(item));
