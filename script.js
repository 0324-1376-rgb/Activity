function formatName(input) {
  let words = input.value.toLowerCase().split(" ");
  for (let i = 0; i < words.length; i++) {
    if (words[i]) {
      words[i] = words[i][0].toUpperCase() + words[i].substring(1);
    }
  }
  input.value = words.join(" ");
}

// Format name inputs
["firstName", "middleName", "lastName"].forEach(id => {
  document.getElementById(id).addEventListener("input", function () {
    formatName(this);
  });
});

const password = document.getElementById("password");
const bar = document.getElementById("bar");
const text = document.getElementById("strengthText");

// Password strength
password.addEventListener("input", function () {
  let value = password.value;
  let strength = 0;

  if (value.length >= 8) strength++;
  if (/[A-Z]/.test(value)) strength++;
  if (/[a-z]/.test(value)) strength++;
  if (/[0-9]/.test(value)) strength++;
  if (/[@$!%*?&]/.test(value)) strength++;

  bar.style.width = "0%";

  if (value.length === 0) {
    text.textContent = "";
    return;
  }

  if (strength <= 2) {
    bar.style.width = "33%";
    bar.style.background = "red";
    text.textContent = "Weak Password";
    text.style.color = "red";
  } else if (strength <= 4) {
    bar.style.width = "66%";
    bar.style.background = "orange";
    text.textContent = "Medium Password";
    text.style.color = "orange";
  } else {
    bar.style.width = "100%";
    bar.style.background = "green";
    text.textContent = "Strong Password";
    text.style.color = "green";
  }
});

// Status icons
function setStatus(input, valid, message = "") {
  let small = input.parentElement.querySelector(".error");
  let existing = input.parentElement.querySelector(".status");
  if (!existing) {
    existing = document.createElement("span");
    existing.classList.add("status");
    existing.style.marginLeft = "10px";
    input.parentElement.appendChild(existing);
  }
  if (valid) {
    existing.textContent = "✔";
    existing.style.color = "green";
    small.textContent = "";
  } else {
    existing.textContent = "✖";
    existing.style.color = "red";
    small.textContent = message;
  }
}

const form = document.getElementById("registrationForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let valid = true;
  const nameRegex = /^[A-Za-z\s]+$/;

  const first = document.getElementById("firstName");
  const middle = document.getElementById("middleName");
  const last = document.getElementById("lastName");
  const course = document.getElementById("course");
  const terms = document.getElementById("terms");
  const gender = document.querySelector('input[name="gender"]:checked');

  // First Name
  if (!first.value || !nameRegex.test(first.value)) {
    setStatus(first, false, "Valid first name required");
    valid = false;
  } else {
    setStatus(first, true);
  }

  // Middle Name
  if (middle.value && !nameRegex.test(middle.value)) {
    setStatus(middle, false, "Letters only");
    valid = false;
  } else if (middle.value) {
    setStatus(middle, true);
  }

  // Last Name
  if (!last.value || !nameRegex.test(last.value)) {
    setStatus(last, false, "Valid last name required");
    valid = false;
  } else {
    setStatus(last, true);
  }

  // Course
  if (!course.value) {
    setStatus(course, false, "Select course");
    valid = false;
  } else {
    setStatus(course, true);
  }

  // Password
  if (bar.style.width === "33%" || password.value === "") {
    setStatus(password, false, "Password must be strong");
    valid = false;
  } else {
    setStatus(password, true);
  }

  // Gender
  const genderGroup = document.querySelectorAll('input[name="gender"]')[0].parentElement;
  if (!gender) {
    setStatus(genderGroup, false, "Select gender");
    valid = false;
  } else {
    setStatus(genderGroup, true);
  }

  // Terms
  if (!terms.checked) {
    setStatus(terms.parentElement, false, "Accept terms required");
    valid = false;
  } else {
    setStatus(terms.parentElement, true);
  }

  // Confirmation popup
  if (valid) {
    if (confirm("All requirements are successeed! Press OK to continue or Cancel to go back.")) {
      alert("Registration Successful!");
      form.reset();
      bar.style.width = "0%";
      text.textContent = "";
      document.querySelectorAll(".status").forEach(el => el.remove());
    }
  } else {
    alert("Please fix the errors before submitting.");
  }
});