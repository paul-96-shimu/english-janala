

window.addEventListener('load', function () {
    const loginButton = document.getElementById("get-started");
    const logoutButton = document.getElementById("logout");

    const navBar = document.querySelector(".navbar");
    const bannerSection = document.getElementById("banner-section");
    const vocabularySection = document.getElementById("lession-data");
    const faqSection = document.getElementById("faq-section");

    function checkLoginStatus() {
        const isLoggedIn = localStorage.getItem("loggedIn");

        if (isLoggedIn === "true") {
            navBar.style.display = "flex";
            vocabularySection.style.display = "block";
            faqSection.style.display = "block";
            bannerSection.style.display = "none";
        } else {
            navBar.style.display = "none";
            vocabularySection.style.display = "none";
            faqSection.style.display = "none";
            bannerSection.style.display = "block";
        }
    }

    loginButton.addEventListener("click", function (event) {
        event.preventDefault();
        localStorage.setItem("loggedIn", "true");
        checkLoginStatus();
    });

    logoutButton.addEventListener("click", function (event) {
        event.preventDefault();
        localStorage.removeItem("loggedIn");
        checkLoginStatus();
    });

    checkLoginStatus();
});
