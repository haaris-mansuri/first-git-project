// Page load check
console.log("JS connected successfully ✅");

// 1️⃣ Admin section show / hide
function showAdminSection() {
  const adminSection = document.getElementById("admin-login");

  if (adminSection.style.display === "none" || adminSection.style.display === "") {
    adminSection.style.display = "block";
  } else {
    adminSection.style.display = "none";
  }
}

// 2️⃣ Dark / Light Theme toggle
document.addEventListener("DOMContentLoaded", function () {

  const toggleBtn = document.getElementById("toggle-btn");

  toggleBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
  });

});


// 3️⃣ Contact form submit → message save
const contactForm = document.getElementById("contact-me-form");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault(); // page reload stop

  const name = document.getElementById("your-name").value;
  const email = document.getElementById("your-email").value;
  const msg = document.getElementById("your-msg").value;

  if (name === "" || email === "" || msg === "") {
    alert("Please fill all fields");
    return;
  }

  const msgBox = document.createElement("div");
  msgBox.innerHTML = `<strong>${name}</strong> (${email})<br>${msg}<hr>`;

  document.getElementById("saari-messages").appendChild(msgBox);

  contactForm.reset();
});

// 4️⃣ Admin login validation (basic)
const adminForm = document.getElementById("admin-form");

adminForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user === "admin" && pass === "1234") {
    alert("Admin Login Successful");
  } else {
    alert("Wrong username or password");
  }
});
