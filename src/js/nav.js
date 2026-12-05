const nav_btn = document.querySelectorAll(".nav-btn");

nav_btn.forEach((btn) => {
  btn.addEventListener("click", () => {
    nav_btn.forEach((item) => {
      item.classList.remove("active");
    });
    btn.classList.add("active");
  });
});
