let userData = {};

function toggleForms() {
  document.getElementById("signupForm").classList.toggle("hidden");
  document.getElementById("loginForm").classList.toggle("hidden");
}

// Sign Up
function signUp() {
  const username = document.getElementById("signup-username").value;
  const password = document.getElementById("signup-password").value;

  if (username && password) {
    userData[username] = password;
    alert("Sign-up successful!");
    toggleForms();
  } else {
    alert("Please fill all fields.");
  }
}

// Log In
function logIn() {
  const username = document.getElementById("login-username").value;
  const password = document.getElementById("login-password").value;

  if (userData[username] === password) {
    alert("Login successful!");
    document.querySelector(".auth-container").classList.add("hidden");
    document.getElementById("taskSection").classList.remove("hidden");
  } else {
    alert("Invalid credentials.");
  }
}

// Add Task
function addTask() {
  const title = document.getElementById("task-title").value;
  const deadline = document.getElementById("task-deadline").value;
  const status = document.getElementById("task-status").value;

  const taskHTML = `
    <div class="task-card">
      <strong>${title}</strong><br/>
      Status: ${status}<br/>
      Deadline: ${deadline}
    </div>
  `;

  document.getElementById("tasks").innerHTML += taskHTML;

  // Clear inputs
  document.getElementById("task-title").value = "";
  document.getElementById("task-deadline").value = "";
  document.getElementById("task-status").value = "pending";
}
