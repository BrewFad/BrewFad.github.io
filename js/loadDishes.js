const apiUrl = "https://web-basics-api-gagashaggy.msk1.amvera.tech/labs/api/";
const apiKey = "c99649ee-e90e-3525-96f0-13a5d74176e4";

let dishes = [];

async function loadDishes() {
    const response = await fetch(apiUrl + "dishes/default?api_key=" + apiKey);

    if (!response.ok) {
        console.error("Не удалось загрузить блюда: " + response.status);
        return;
    }

    dishes = await response.json();
    dishes.sort((a, b) => a.name.localeCompare(b.name));

    dishes.forEach((dish) => {
        dish.image = apiUrl + dish.image + "?api_key=" + apiKey;

        if (dish.category === "main-course") {
            dish.category = "main";
        }
    });

    categories.forEach((category) => {
        displayDishes(category, null);
    });
}

loadDishes();
