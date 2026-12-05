const isindex =
  location.pathname.endsWith("/") || location.pathname.endsWith("/index.html");

const basePath = isindex ? "./" : "../../";

const pages = {
  home: basePath + "index.html",
  products: basePath + "src/pages/product-details.html",
  cart: basePath + "src/pages/Cart.html",
  account: basePath + "src/pages/Account.html",
};

const navbarpath = isindex ? "./src/pages/nav.html" : "./nav.html";

fetch(navbarpath)
  .then((Response) => Response.text())
  .then((data) => {
    document.querySelector("#navbar").innerHTML = data;

    document.querySelectorAll("[data-page]").forEach((link) => {
      link.href = pages[link.dataset.page];

      const currentPage = location.pathname.endsWith(
        link.getAttribute("href").split("/").pop(),
      );

      if (currentPage) {
        link.querySelector(".nav-btn")?.classList.add("active");
      }
    });
  });
