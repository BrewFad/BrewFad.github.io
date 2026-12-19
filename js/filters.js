document.querySelectorAll(".filter").forEach((button) => {
    button.addEventListener("click", () => {
        const filters = button.parentElement;
        const category = filters.dataset.category;

        if (button.classList.contains("active")) {
            button.classList.remove("active");
            displayDishes(category, null);
        } else {
            filters.querySelectorAll(".filter").forEach((item) => {
                item.classList.remove("active");
            });
            button.classList.add("active");
            displayDishes(category, button.dataset.kind);
        }
    });
});
