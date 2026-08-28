let slides = document.querySelectorAll('.slide'); // grabs all 3 slides
let current = 0; // start with slide 0 = image1.jpg
function showSlide(n) {
    slides.forEach(slide => slide.classList.remove('active')); // remove active from all
    slides[n].classList.add('active'); // add active to the one we want
}
document.querySelector('.next').addEventListener('click', () => {
    current = (current + 1) % slides.length; // 0 -> 1 -> 2 -> 0 -> 1...
    showSlide(current);
});
setInterval(() => {
    current = (current + 1) % slides.length;
    showSlide(current);
}, 4000); // 4000ms = 4 seconds