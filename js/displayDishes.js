const categories = ["soup", "main", "drink"];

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

function displayDishes() {
    dishes.sort((a, b) => a.name.localeCompare(b.name));

    dishes.forEach((dish) => {
        const selector = '.dishes[data-category="' + dish.category + '"]';
        const container = document.querySelector(selector);
        container.append(createDishCard(dish));
    });
}

displayDishes();
