
// SIGN UP

const password = document.querySelector("#password");
    const passwordToggle = document.querySelector(".password-toggle");

    passwordToggle.addEventListener("click", () => {
      const showPassword = password.type === "password";
      password.type = showPassword ? "text" : "password";
      passwordToggle.setAttribute("aria-pressed", String(showPassword));
      passwordToggle.setAttribute(
        "aria-label",
        showPassword ? "Hide password" : "Show password"
      );
    });

    document.querySelector("#signup-form").addEventListener("submit", (event) => {
      event.preventDefault();

      if (!/\d/.test(password.value)) {
        password.setCustomValidity("Please include at least one number.");
        password.reportValidity();
        password.setCustomValidity("");
        return;
      }

      alert("The form is ready to connect to your sign-up service.");
    });

// LOG IN