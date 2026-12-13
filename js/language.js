window.googleTranslateElementInit = function () {

    new google.translate.TranslateElement({

        pageLanguage: "en",
        includedLanguages: "en,sq,de,it",
        autoDisplay: false

    }, "google_translate_element");

};

document.addEventListener("DOMContentLoaded", function () {

    const selector = document.getElementById("language-select");

    if (!selector) return;

    const script = document.createElement("script");

    script.src =
        "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";

    script.async = true;

    document.head.appendChild(script);

    function translatePage(language, attempt = 0) {

        const googleSelector =
            document.querySelector(".goog-te-combo");

        if (googleSelector && googleSelector.options.length > 1) {

            googleSelector.value = language;

            googleSelector.dispatchEvent(
                new Event("change", { bubbles: true })
            );

        } else if (attempt < 40) {

            setTimeout(function () {

                translatePage(language, attempt + 1);

            }, 250);

        } else {

            console.error("Google Translate could not load.");

        }

    }

    selector.addEventListener("change", function () {

        const language = this.value;

        localStorage.setItem("websiteLanguage", language);

        translatePage(language);

    });

    const savedLanguage =
        localStorage.getItem("websiteLanguage") || "en";

    selector.value = savedLanguage;

    if (savedLanguage !== "en") {

        translatePage(savedLanguage);

    }

});