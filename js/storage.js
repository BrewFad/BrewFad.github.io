const selectedDishes = {
    soup: null,
    main: null,
    salad: null,
    drink: null,
    dessert: null
};

function loadOrder() {
    const ids = JSON.parse(localStorage.getItem("order")) || {};

    categories.forEach((category) => {
        selectedDishes[category] = null;

        dishes.forEach((dish) => {
            if (dish.id === ids[category]) {
                selectedDishes[category] = dish;
            }
        });
    });
}

function saveOrder() {
    const ids = {};

    categories.forEach((category) => {
        if (selectedDishes[category]) {
            ids[category] = selectedDishes[category].id;
        }
    });

    localStorage.setItem("order", JSON.stringify(ids));
}

function getTotal() {
    let total = 0;

    categories.forEach((category) => {
        if (selectedDishes[category]) {
            total += selectedDishes[category].price;
        }
    });

    return total;
}
