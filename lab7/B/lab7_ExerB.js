/* Progress Bar */

const fields = [

    document.getElementById("name"),
    document.getElementById("email"),
    document.getElementById("phone"),
    document.getElementById("activity")
];

const bar = document.getElementById("bar");

const percentage =
document.getElementById("percentage");

const message =
document.getElementById("message");

/* Update Progress */
function updateProgress(){
    let completed = 0;
    fields.forEach(field => {
        if(field.value.trim() !== ""){
            completed++;
        }
    });

    let progress = (completed / 4) * 100;

    bar.style.width = progress + "%";

    percentage.textContent =
    progress + "% Completed";

    if(progress === 100){

        message.textContent =
        "Ready to submit!";
    }
    else{

        message.textContent = "";
    }
}

/* Detect User Input */
fields.forEach(field => {
    field.addEventListener(
        "input",
        updateProgress
    );

    field.addEventListener(
        "change",
        updateProgress
    );
});

/* Submit Form */
document
.getElementById("signupForm")
.addEventListener(
    "submit",
    function(event){

        event.preventDefault();

        alert(
            "Registration Submitted Successfully!"
        );
    }
);