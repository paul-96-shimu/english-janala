

const faqBtn = document.getElementById("faq-btn");
const learnBtn = document.getElementById("learn-btn");
const faqSection = document.getElementById("faq-section");
const learnSection = document.getElementById("lession");

function smoothScroll(target) {
    target.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

faqBtn.addEventListener("click", function (event) {
    event.preventDefault();
    smoothScroll(faqSection);
});

learnBtn.addEventListener("click", function (event) {
    event.preventDefault();
    smoothScroll(learnSection);
});

