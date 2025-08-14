// Fungsi untuk toggle password visibility
document
  .getElementById("togglePassword")
  .addEventListener("click", function () {
    const passwordInput = document.getElementById("password");
    const eyeIcon = document.getElementById("eyeIcon");

    // Toggle the type attribute
    const type =
      passwordInput.getAttribute("type") === "password" ? "text" : "password";
    passwordInput.setAttribute("type", type);

    // Toggle the eye icon
    eyeIcon.src =
      type === "password"
        ? "../Login Page/img login page/show.png"
        : "../Login Page/img login page/hide.png";
  });

// Fungsi untuk mengaktifkan tombol "Masuk" jika email dan password diisi


// Fungsi untuk memeriksa apakah form valid



// Mengarahkan ke halaman register saat tautan diklik
document
  .getElementById("register-link")
  .addEventListener("click", function (event) {
    event.preventDefault(); // Mencegah perilaku default tautan
    window.location.href = "../Registration Page/registrationpage.html"; // Mengarahkan ke halaman registrasi
  });
