document.addEventListener("DOMContentLoaded", function () {

    // 4. AUTOMATIC SLIDESHOW
    let slideIndex = 0;

    function showSlides() {
        let slides = document.getElementsByClassName("slide");

        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }

        slideIndex++;
        if (slideIndex > slides.length) {
            slideIndex = 1;
        }

        slides[slideIndex - 1].style.display = "block";
        setTimeout(showSlides, 3000); // Transition every 3 seconds
    }

    showSlides();


    // 6. PROGRESS BAR (Loyalty Coffee Stamp Tracker)
    const progressBar = document.getElementById("progress-bar");
    const increaseBtn = document.getElementById("increase-progress");
    const resetBtn = document.getElementById("reset-progress");
    const loyaltyStatus = document.getElementById("loyalty-status");

    let progress = 0;

    increaseBtn.addEventListener("click", function () {
        if (progress < 100) {
            progress += 20; // Each coffee = 1 stamp (20%)
            let stamps = progress / 20;
            progressBar.style.width = progress + "%";
            progressBar.textContent = stamps + "/5 Stamps";

            if (progress === 100) {
                loyaltyStatus.innerHTML = "<strong>Reward Unlocked!</strong> Enjoy your Free Specialty Drink!";
            } else {
                loyaltyStatus.innerHTML = `You have <strong>${stamps} of 5 stamps</strong> — ${5 - stamps} more to go!`;
            }
        } else {
            alert("You already unlocked a Free Specialty Drink! Click Reset Stamps to start a new card.");
        }
    });

    resetBtn.addEventListener("click", function () {
        progress = 0;
        progressBar.style.width = "0%";
        progressBar.textContent = "0%";
        loyaltyStatus.innerHTML = "Collect <strong>5 stamps</strong> to unlock a <strong>Free Specialty Drink</strong>!";
    });


    // 7. COLLAPSIBLE SECTION (Café FAQs)
    const collapsibleButtons = document.querySelectorAll(".collapsible");

    collapsibleButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const content = this.nextElementSibling;
            if (content.style.display === "block") {
                content.style.display = "none";
            } else {
                content.style.display = "block";
            }
        });
    });

});