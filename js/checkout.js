const emptyText = {
    soup: "Не выбран",
    main: "Не выбрано",
    salad: "Не выбран",
    drink: "Не выбран",
    dessert: "Не выбран"
};

const orderFields = {
    soup: "soup_id",
    main: "main_course_id",
    salad: "salad_id",
    drink: "drink_id",
    dessert: "dessert_id"
};

function renderOrder() {
    const container = document.querySelector(".order-dishes");
    container.innerHTML = "";

    categories.forEach((category) => {
        const dish = selectedDishes[category];
        const block = document.querySelector('.order-category[data-category="' + category + '"]');

        if (dish) {
            const card = createDishCard(dish, "Удалить");

            card.querySelector("button").addEventListener("click", () => {
                removeDish(category);
            });

            container.append(card);
            block.querySelector(".order-dish").textContent = dish.name + " " + dish.price + "₽";
        } else {
            block.querySelector(".order-dish").textContent = emptyText[category];
        }
    });

    document.querySelector(".composition-empty").hidden = container.children.length > 0;
    document.querySelector(".order-total-price").textContent = getTotal() + "₽";
}

function removeDish(category) {
    selectedDishes[category] = null;
    saveOrder();
    renderOrder();
}

async function sendOrder(form) {
    const order = Object.fromEntries(new FormData(form));
    order.subscribe = form.subscribe.checked ? 1 : 0;

    if (order.delivery_type === "now") {
        delete order.delivery_time;
    }

    categories.forEach((category) => {
        if (selectedDishes[category]) {
            order[orderFields[category]] = selectedDishes[category].id;
        }
    });

    try {
        const response = await fetch(apiUrl + "orders?api_key=" + apiKey, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(order)
        });

        if (!response.ok) {
            const data = await response.json();
            throw new Error(data.error || response.status);
        }

        localStorage.removeItem("order");
        loadOrder();
        renderOrder();
        form.reset();
        alert("Заказ оформлен");
    } catch (error) {
        alert("Не удалось оформить заказ: " + error.message);
    }
}

document.querySelector(".order form").addEventListener("submit", (event) => {
    event.preventDefault();

    const message = getMessage();

    if (message !== null) {
        showNotification(message);
    } else {
        sendOrder(event.target);
    }
});

async function showOrder() {
    await loadDishes();
    loadOrder();
    renderOrder();
}

showOrder();
