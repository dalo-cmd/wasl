document.addEventListener("DOMContentLoaded", function () {

    const loginBox = document.getElementById("loginBox");
    const createAccountBox = document.getElementById("createAccountBox");

    window.toggleAuthModal = function () {

        if (!loginBox || !createAccountBox) return;

        const isOpen =
            loginBox.style.display === "block" ||
            createAccountBox.style.display === "block";

        loginBox.style.display = isOpen ? "none" : "block";
        createAccountBox.style.display = "none";

    };

    window.showCreateAccountForm = function () {

        if (loginBox && createAccountBox) {
            loginBox.style.display = "none";
            createAccountBox.style.display = "block";
        }

    };

    window.showLoginForm = function () {

        if (loginBox && createAccountBox) {
            createAccountBox.style.display = "none";
            loginBox.style.display = "block";
        }

    };

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            if (loginBox) loginBox.style.display = "none";
            if (createAccountBox) createAccountBox.style.display = "none";
        }

    });


    const ratingButtons = document.querySelectorAll(".rating-numbers button");

    const ratingValue = document.querySelector("#feedbackPanel [name=rating]");

    ratingButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            ratingValue.value = button.dataset.rating;

            ratingButtons.forEach(function (item) {
                item.classList.remove("selected");
            });

            button.classList.add("selected");

        });

    });


    const feedbackText = document.querySelector(".feedback-panel textarea");
    const feedbackPanel = document.querySelector(".feedback-panel");

    const feedbackTab = document.querySelector(".feedback-tab");
    const feedbackClose = document.querySelector(".feedback-close");
    const authStatus = document.getElementById("wasl-auth-status");
    const isLoggedIn = authStatus?.dataset.loggedIn === "true";

    if (feedbackPanel) {

        feedbackPanel.addEventListener("submit", function (event) {

            if (!isLoggedIn) {
                event.preventDefault();

                if (feedbackPanel) {
                    feedbackPanel.classList.remove("open");
                }

                if (loginBox && createAccountBox) {
                    loginBox.style.display = "block";
                    createAccountBox.style.display = "none";
                }

                return;
            }

            const comment = feedbackText
                ? feedbackText.value.trim()
                : "";

            if (!ratingValue.value) {
                event.preventDefault();
                alert("فضلاً اختر تقييمك من 1 إلى 5.");
                return;
            }

            if (!comment) {
                event.preventDefault();
                alert("فضلاً اكتب ملاحظتك قبل الإرسال.");
                return;
            }

        });

    }

    if (feedbackTab && feedbackPanel) {

        feedbackTab.addEventListener("click", function () {
            feedbackPanel.classList.add("open");
        });

    }

    if (feedbackClose && feedbackPanel) {

        feedbackClose.addEventListener("click", function () {
            feedbackPanel.classList.remove("open");
        });

    }

});