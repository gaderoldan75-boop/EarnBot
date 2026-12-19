// ===================================
// EARNBOT - MAIN JAVASCRIPT
// ===================================

console.log("EarnBot is running!");

document.addEventListener("DOMContentLoaded", function () {

    // Get all buttons
    const loginButton = document.querySelector(".login-btn");
    const signupButton = document.querySelector(".signup-btn");
    const getStartedButton = document.querySelector(".primary-btn");
    const exploreButton = document.querySelector(".outline-btn");

    // Login button
    loginButton.addEventListener("click", function () {
        alert("Welcome back to EarnBot! Login feature is coming soon.");
    });

    // Sign Up button
    signupButton.addEventListener("click", function () {
        alert("Welcome to EarnBot! Registration feature is coming soon.");
    });

    // Get Started button
    getStartedButton.addEventListener("click", function () {
        document.querySelector("#how-it-works").scrollIntoView({
            behavior: "smooth"
        });
    });

    // Explore button
    exploreButton.addEventListener("click", function () {
        document.querySelector("#about").scrollIntoView({
            behavior: "smooth"
        });
    });

    console.log("EarnBot buttons are ready!");

});