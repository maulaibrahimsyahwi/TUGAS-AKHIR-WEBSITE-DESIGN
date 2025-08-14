// Menu SIDE BAR
const navbarNav = document.querySelector(".navbar-nav");
document.querySelector("#hamburger-menu").onclick = () => {
  navbarNav.classList.toggle("active");
};

document.addEventListener("DOMContentLoaded", function () {
  const dropdowns = document.querySelectorAll(".dropdowns, .dropdown");

  // Menyembunyikan semua dropdown saat halaman dimuat
  dropdowns.forEach((dropdown) => {
    dropdown.style.display = "none";
  });

  const dropdownParents = document.querySelectorAll(".dropdown-parent");

  dropdownParents.forEach((parent) => {
    const link = parent.querySelector("a");
    const dropdown = parent.querySelector(".dropdowns, .dropdown");

    // Hover event
    parent.addEventListener("mouseenter", () => {
      dropdown.style.display = "flex";
    });

    parent.addEventListener("mouseleave", () => {
      dropdown.style.display = "none";
    });

    // Klik toggle dropdown
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const isVisible = dropdown.style.display === "flex";
      closeAllDropdowns();
      dropdown.style.display = isVisible ? "none" : "flex";
    });
  });

  /*************  ✨ Codeium Command ⭐  *************/
  /**
   * Menutup semua dropdown
   */
  /******  4b52ce4f-53fb-4031-b901-7f4e6d957143  *******/
  function closeAllDropdowns() {
    dropdowns.forEach((dropdown) => {
      dropdown.style.display = "none";
    });
  }

  // Klik di luar dropdown untuk menutup semua dropdown
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".dropdown-parent")) {
      closeAllDropdowns();
    }
  });
});
// bagian main

document
  .getElementById("search-input")
  .addEventListener("keypress", (event) => {
    if (event.keyCode === 13) {
      searchCourses();
    }
  });
// Menambahkan event listener pada setiap kursus card
const courseCards = document.querySelectorAll(".course-card");
const courses = document.querySelectorAll(".course-card");
const coursesContainer = document.getElementById("courses");
let found = false;

courseCards.forEach((card) => {
  card.addEventListener("click", () => {
    // Anda dapat mengganti dengan fungsi yang ingin dilakukan saat kursus card diklik
    alert(
      "Kursus " +
        card.querySelector(".col-content").textContent +
        " telah diklik!"
    );
  });
});

function sortCourses() {
  const levelFilter = document.getElementById("sort-level").value;
  const priceFilter = document.getElementById("sort-price").value;
  const categoryFilter = document.getElementById("sort-category").value;

  const courses = document.querySelectorAll(".course-card");

  courses.forEach((course) => {
    const courseLevel = course.getAttribute("data-level");
    const coursePrice = parseInt(course.getAttribute("data-price"));
    const coursePopular = course.getAttribute("data-popular");

    let levelMatch = levelFilter === "all" || courseLevel === levelFilter;
    let priceMatch =
      priceFilter === "all" ||
      (priceFilter === "highest" && coursePrice >= 399000) ||
      (priceFilter === "lowest" && coursePrice <= 99000);
    let categoryMatch =
      categoryFilter === "all" ||
      (categoryFilter === "popular" && coursePopular === "1") ||
      (categoryFilter === "newest" && coursePopular === "2") ||
      (categoryFilter === "oldest" && coursePopular === "3");

    if (levelMatch && priceMatch && categoryMatch) {
      course.style.display = "block";
    } else {
      course.style.display = "none";
    }
  });
}

function searchCourses() {
  const searchInput = document
    .getElementById("search-input")
    .value.toLowerCase();
  // Menambahkan pengecekan jika input pencarian kosong
  if (searchInput === "") {
    const noResultsMessage = document.querySelector(".no-results");
    if (noResultsMessage) {
      noResultsMessage.remove();
    }
    const courses = document.querySelectorAll(".course-card");
    courses.forEach((course) => {
      course.style.display = "flex";
    });
    return;
  }

  courses.forEach((course) => {
    const title = course
      .querySelector(".col-content")
      .textContent.toLowerCase();
    const level = course
      .querySelector("p:nth-of-type(1)")
      .textContent.toLowerCase();
    const duration = course
      .querySelector("p:nth-of-type(2)")
      .textContent.toLowerCase();

    if (
      title.includes(searchInput) ||
      level.includes(searchInput) ||
      duration.includes(searchInput)
    ) {
      course.style.display = "flex";
      found = true;
    } else {
      course.style.display = "none";
    }
  });

  const noResultsMessage = document.querySelector(".no-results");
  if (!found) {
    if (!noResultsMessage) {
      const message = document.createElement("div");
      message.className = "no-results";
      message.textContent = `Hasil pencarian dengan kata kunci "${searchInput}" tidak ditemukan`;
      coursesContainer.appendChild(message);
    } else {
      noResultsMessage.textContent = `Hasil pencarian dengan kata kunci "${searchInput}" tidak ditemukan`;
    }
  } else if (noResultsMessage) {
    noResultsMessage.remove();
  }
}
