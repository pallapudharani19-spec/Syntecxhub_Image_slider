const slides = document.querySelector(".slides");
const images = document.querySelectorAll(".slides img");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");
const dotsContainer = document.querySelector(".dots");

let index = 0;
let autoSlide = setInterval(moveNext, 3000);

function updateSlider() {
    slides.style.transform = `translateX(-${index * 100}%)`;
    document.querySelectorAll(".dot").forEach(dot => dot.classList.remove("active"));
    document.querySelectorAll(".dot")[index].classList.add("active");
}

function moveNext() {
    index = (index + 1) % images.length;
    updateSlider();
}

function movePrev() {
    index = (index - 1 + images.length) % images.length;
    updateSlider();
}

next.addEventListener("click", () => {
    moveNext();
    resetAuto();
});

prev.addEventListener("click", () => {
    movePrev();
    resetAuto();
});

function resetAuto() {
    clearInterval(autoSlide);
    autoSlide = setInterval(moveNext, 3000);
}

images.forEach((_, i) => {
    const dot = document.createElement("span");
    dot.classList.add("dot");
    if(i === 0) dot.classList.add("active");

    dot.addEventListener("click", () => {
        index = i;
        updateSlider();
        resetAuto();
    });

    dotsContainer.appendChild(dot);
});