const categories = ["soup", "main", "salad", "drink", "dessert"];

function createDishCard(dish) {
    const card = document.createElement("div");
    card.classList.add("dish");
    card.dataset.dish = dish.keyword;

    const img = document.createElement("img");
    img.src = "../images/" + dish.image;
    img.alt = dish.name;

    const price = document.createElement("p");
    price.textContent = dish.price + "₽";

    const name = document.createElement("p");
    name.textContent = dish.name;

    const count = document.createElement("p");
    count.textContent = dish.count;

    const button = document.createElement("button");
    button.textContent = "Добавить";

    card.append(img, price, name, count, button);

    card.addEventListener("click", () => {
        selectDish(card.dataset.dish);
    });

    return card;
}

function displayDishes(category, kind) {
    const selector = '.dishes[data-category="' + category + '"]';
    const container = document.querySelector(selector);
    container.innerHTML = "";

    dishes.forEach((dish) => {
        const isKind = kind === null || dish.kind === kind;
        if (dish.category === category && isKind) {
            container.append(createDishCard(dish));
        }
    });
}

dishes.sort((a, b) => a.name.localeCompare(b.name));

categories.forEach((category) => {
    displayDishes(category, null);
});
