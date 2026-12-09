/* Automatic Slideshow */

let slideIndex = 0;

function showSlides() {

    let slides =
    document.getElementsByClassName("slide");

    for(let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slideIndex++;

    if(slideIndex > slides.length) {
        slideIndex = 1;
    }

    slides[slideIndex - 1].style.display = "block";

    setTimeout(showSlides, 3000);
}

showSlides();

/* Progress Bar */

let progress = 0;

const joinBtn =
document.getElementById("join");

const resetBtn =
document.getElementById("reset");

const bar =
document.getElementById("bar");

const percentage =
document.getElementById("percentage");

const message =
document.getElementById("message");

joinBtn.addEventListener("click", function() {

    if(progress < 100){

        progress += 10;

        bar.style.width = progress + "%";

        percentage.textContent =
        progress + "%";
    }

    if(progress >= 100){

        message.textContent =
        "Registration full!";

        joinBtn.disabled = true;
    }
});

resetBtn.addEventListener("click", function() {

    progress = 0;

    bar.style.width = "0%";

    percentage.textContent = "0%";

    message.textContent = "";

    joinBtn.disabled = false;
});

/* FAQ */

const collapsibles =
document.querySelectorAll(".collapsible");

collapsibles.forEach(function(button){

    button.addEventListener("click", function(){

        const panel =
        this.nextElementSibling;

        if(panel.style.display === "block"){
            panel.style.display = "none";
        }
        else{
            panel.style.display = "block";
        }

    });

});