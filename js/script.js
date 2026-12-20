/* ========================================
            NavBar Start
====================================== */
const menuItems = document.querySelectorAll(".main_menu .menu ul li");

menuItems.forEach((item) => {
  item.querySelector("a").addEventListener("click", (event) => {
    event.preventDefault();

    menuItems.forEach((menu) => {
      menu.classList.remove("active");
    });

    item.classList.add("active");
  });
});
/* ========================================
            NavBar End
====================================== */

/* ========================================
        Work Portfolio Section Start
====================================== */
const filterButtons = document.querySelectorAll(
  "#portfolio .portfolio_menu button",
);

const portfolioItems = document.querySelectorAll("#portfolio .portfolio_item");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filterValue = button.dataset.filter;

    // Active button change
    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    // Filter portfolio items
    portfolioItems.forEach((item) => {
      const category = item.dataset.category;

      if (filterValue === "all" || filterValue === category) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});
/* ========================================
        Work Portfolio Section End
====================================== */
