// Keeps the footer year current so you never have to edit it by hand.
document.addEventListener("DOMContentLoaded", function () {
    var year = document.getElementById("year");
    if (year) {
        year.textContent = new Date().getFullYear();
    }
});
