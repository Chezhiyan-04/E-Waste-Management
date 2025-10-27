// User Login
document.getElementById("userLoginForm")?.addEventListener("submit", function(e) {
    e.preventDefault();
  
    const username = document.getElementById("userUsername").value.trim();
    const password = document.getElementById("userPassword").value.trim();
  
    const storedUser = localStorage.getItem("username");
    const storedPass = localStorage.getItem("password");
  
    if (username === storedUser && password === storedPass) {
      alert("User Login Successful!");
      window.location.href = "user.html";
    } else {
      alert("Invalid User Credentials!");
    }
  });
  
  // Admin Login
  document.getElementById("adminLoginForm")?.addEventListener("submit", function(e) {
    e.preventDefault();
  
    const adminUser = document.getElementById("adminUsername").value.trim();
    const adminPass = document.getElementById("adminPassword").value.trim();
  
    // Hardcoded admin credentials
    if (adminUser === "admin" && adminPass === "admin123") {
      alert("Admin Login Successful!");
      window.location.href = "admin.html";
    } else {
      alert("Invalid Admin Credentials!");
    }
  });
  