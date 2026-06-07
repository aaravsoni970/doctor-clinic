document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("appointmentForm");

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("Appointment Request Submitted Successfully!");

        form.reset();

    });

});

window.addEventListener("scroll",()=>{

    let scroll =
        window.scrollY /
        (document.body.scrollHeight - window.innerHeight);

    let hue = scroll * 180;

    document.body.style.filter =
        `hue-rotate(${hue}deg)`;

});