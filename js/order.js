function markSelected() {
    document.querySelectorAll(".dish").forEach((card) => {
        let isSelected = false;

        categories.forEach((category) => {
            const dish = selectedDishes[category];

            if (dish && dish.keyword === card.dataset.dish) {
                isSelected = true;
            }
        });

        card.classList.toggle("selected", isSelected);
    });
}

function updatePanel() {
    const total = getTotal();

    document.querySelector(".order-panel").hidden = total === 0;
    const price = document.querySelector(".order-panel-price");
    price.textContent = "Итого: " + total + "₽";

    const link = document.querySelector(".order-panel-link");

    if (getMessage() === null) {
        link.href = "order.html";
        link.classList.remove("disabled");
    } else {
        link.removeAttribute("href");
        link.classList.add("disabled");
    }
}

function selectDish(keyword) {
    dishes.forEach((dish) => {
        if (dish.keyword === keyword) {
            selectedDishes[dish.category] = dish;
        }
    });

    saveOrder();
    markSelected();
    updatePanel();
}

async function showMenu() {
    await loadDishes();
    loadOrder();

    categories.forEach((category) => {
        displayDishes(category, null);
    });

    updatePanel();
}

window.addEventListener("pageshow", (event) => {
    if (event.persisted) {
        location.reload();
    }
});

showMenu();
