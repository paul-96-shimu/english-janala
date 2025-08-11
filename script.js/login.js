document.getElementById("get-started").addEventListener("click", function (event) {
    event.preventDefault();

    const nameInput = document.getElementById("input");
    const loginCodeInput = document.getElementById("input-text");
    const navbar = document.querySelector("header");
    const vocabularySection = document.querySelector("#lession-container");
    const faqSection = document.querySelector("#faq-section");
    const bannerSection = document.querySelector("#banner-section");
    const footerSection = document.querySelector("footer");
    const lessionSection = document.querySelector("#lession");


    faqSection.style.display = "none";
    vocabularySection.style.display = "none";
    lessionSection.style.display = "none";


    const nameValue = nameInput.value.trim();
    const loginCodeValue = loginCodeInput.value.trim();


    if (nameValue === "" || loginCodeValue === "") {
        alert("Plaese enter your lName");
        return;
    }


    const loginCodeNumber = parseInt(loginCodeValue);
    if (isNaN(loginCodeNumber) || loginCodeValue.toString().length !== 6) {
        alert("Plase Enter the six digit code");
        return;
    }


    alert("Login Successful!");


    bannerSection.style.display = "none";


    navbar.style.display = "block";
    vocabularySection.style.display = "flex";
    faqSection.style.display = "block";
    lessionSection.style.display = "block";
});


document.getElementById("logout").addEventListener("click", function () {
    const navbar = document.querySelector("header");
    const vocabularySection = document.querySelector("#lession-container");
    const faqSection = document.querySelector("#faq-section");
    const lessionSection = document.querySelector("#lession");
    const bannerSection = document.querySelector("#banner-section");
    const footerSection = document.querySelector("footer");
    const pageContainer = document.getElementById("page-container");


    navbar.style.display = "none";
    vocabularySection.style.display = "none";
    faqSection.style.display = "none";
    lessionSection.style.display = "none";
    pageContainer.style.display = "none";

    bannerSection.style.display = "block";
    footerSection.style.display = "block";
});
