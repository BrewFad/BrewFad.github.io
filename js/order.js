const selectedDishes = {
    soup: null,
    main: null,
    salad: null,
    drink: null,
    dessert: null
};

const emptyText = {
    soup: "Блюдо не выбрано",
    main: "Блюдо не выбрано",
    salad: "Блюдо не выбрано",
    drink: "Напиток не выбран",
    dessert: "Блюдо не выбрано"
};

function updateOrder() {
    let hasSelected = false;

    categories.forEach((category) => {
        if (selectedDishes[category] !== null) {
            hasSelected = true;
        }
    });

    document.querySelector(".order-empty").hidden = hasSelected;

    let total = 0;

    categories.forEach((category) => {
        const selector = '.order-category[data-category="' + category + '"]';
        const block = document.querySelector(selector);
        const line = block.querySelector(".order-dish");
        const dish = selectedDishes[category];

        block.hidden = !hasSelected;

        if (dish) {
            line.textContent = dish.name + " " + dish.price + "₽";
            block.querySelector('input[type="hidden"]').value = dish.keyword;
            total += dish.price;
        } else {
            line.textContent = emptyText[category];
            block.querySelector('input[type="hidden"]').value = "";
        }
    });

    const totalBlock = document.querySelector(".order-total");
    totalBlock.hidden = !hasSelected;
    totalBlock.querySelector(".order-total-price").textContent = total + "₽";
}

function selectDish(keyword) {
    dishes.forEach((dish) => {
        if (dish.keyword === keyword) {
            selectedDishes[dish.category] = dish;
        }
    });

    updateOrder();
}

document.querySelector(".order form").addEventListener("reset", () => {
    categories.forEach((category) => {
        selectedDishes[category] = null;
    });

    updateOrder();
});

updateOrder();
