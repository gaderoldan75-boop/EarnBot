import { supabase } from "./supabase.js";

const signupForm = document.getElementById("signupForm");
const message = document.getElementById("message");
const submitButton = signupForm.querySelector('button[type="submit"]');

signupForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!fullName || !email || password.length < 6) {
    message.textContent = "Please complete all fields. Password must be at least 6 characters.";
    return;
  }

  submitButton.disabled = true;
  message.textContent = "Creating your account...";

  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName
        }
      }
    });

    if (error) {
      message.textContent = "Registration failed: " + error.message;
      return;
    }

    if (data.session && data.user) {
      const { error: profileError } = await supabase
        .from("profiles")
        .upsert({
          id: data.user.id,
          full_name: fullName
        });

      if (profileError) {
        message.textContent =
          "Account created, but profile setup failed: " +
          profileError.message;
        return;
      }
    }

    message.textContent = data.session
      ? "Account created successfully! You can now log in."
      : "Registration submitted! Check your email to confirm your account.";

    signupForm.reset();

  } catch (error) {
    message.textContent = "Something went wrong: " + error.message;
  } finally {
    submitButton.disabled = false;
  }
});