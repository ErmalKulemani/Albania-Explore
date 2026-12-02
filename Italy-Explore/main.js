
/* =========================================
   ITALY EXPLORE
   LANGUAGE SYSTEM
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const languageButtons = document.querySelectorAll(".language-btn");

    const translatableElements = document.querySelectorAll("[data-en][data-it]");

    function changeLanguage(language) {

        document.documentElement.lang = language;

        translatableElements.forEach(element => {
            element.textContent = element.dataset[language];
        });

        languageButtons.forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.lang === language
            );
        });

        localStorage.setItem("italyLanguage", language);
    }

    languageButtons.forEach(button => {
        button.addEventListener("click", function () {
            changeLanguage(this.dataset.lang);
        });
    });

    const savedLanguage = localStorage.getItem("italyLanguage") || "en";

    changeLanguage(savedLanguage);

});

