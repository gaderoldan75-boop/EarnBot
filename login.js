import { supabase } from "./supabase.js";

const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");
const submitButton = loginForm.querySelector('button[type="submit"]');

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  submitButton.disabled = true;
  message.textContent = "Logging in...";

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      message.textContent = "Login failed: " + error.message;
      return;
    }

    message.textContent = "Login successful! Welcome to EarnBot.";

    window.location.href = "index.html";

  } catch (error) {
    message.textContent = "Something went wrong: " + error.message;
  } finally {
    submitButton.disabled = false;
  }
});