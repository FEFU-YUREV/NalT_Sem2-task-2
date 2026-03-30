document.addEventListener("DOMContentLoaded", function () {
  d3.select('input[type="button"]').on("click", function () {
    const menuItems = d3.selectAll(".menu a");
    const contentItems = d3.selectAll(".content div");

    menuItems.style("background", "rgb(209, 222, 241)");

    const menuLanguages = menuItems.nodes().map(function (item) {
      return d3.select(item).text();
    });

    contentItems
      .filter(function () {
        const contentLanguage = d3.select(this).select("b").text();
        return menuLanguages.indexOf(contentLanguage) === -1;
      })
      .remove();
  });
});
