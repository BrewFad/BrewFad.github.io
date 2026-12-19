const dishFields = [
    { field: "soup_id", title: "Суп" },
    { field: "main_course_id", title: "Основное блюдо" },
    { field: "salad_id", title: "Салат/стартер" },
    { field: "drink_id", title: "Напиток" },
    { field: "dessert_id", title: "Десерт" }
];

const viewModal = document.querySelector("#view-modal");
const editModal = document.querySelector("#edit-modal");
const deleteModal = document.querySelector("#delete-modal");
const editForm = editModal.querySelector("form");

let orders = [];
let currentOrder = null;

async function request(path, options) {
    const response = await fetch(apiUrl + path + "?api_key=" + apiKey, options);
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || response.status);
    }

    return data;
}

function getOrderDishes(order) {
    const result = [];

    dishFields.forEach((item) => {
        dishes.forEach((dish) => {
            if (dish.id === order[item.field]) {
                result.push({
                    title: item.title,
                    name: dish.name,
                    price: dish.price
                });
            }
        });
    });

    return result;
}

function getPrice(order) {
    let total = 0;

    getOrderDishes(order).forEach((dish) => {
        total += dish.price;
    });

    return total;
}

function formatDate(value) {
    const date = new Date(value + "Z");
    const time = date.toLocaleTimeString("ru-RU", {
        hour: "2-digit",
        minute: "2-digit"
    });

    return date.toLocaleDateString("ru-RU") + " " + time;
}

function getDeliveryTime(order) {
    if (order.delivery_type === "by_time" && order.delivery_time) {
        return order.delivery_time.slice(0, 5);
    }

    return "Как можно скорее (с 7:00 до 23:00)";
}

function fillComposition(modal, order) {
    const container = modal.querySelector(".composition");
    container.innerHTML = "";

    getOrderDishes(order).forEach((dish) => {
        const title = document.createElement("span");
        title.textContent = dish.title;

        const name = document.createElement("span");
        name.textContent = dish.name + " (" + dish.price + "₽)";

        container.append(title, name);
    });

    const total = modal.querySelector(".total");
    total.textContent = "Стоимость: " + getPrice(order) + "₽";
    modal.querySelector(".created").textContent = formatDate(order.created_at);
}

function openView(order) {
    viewModal.querySelectorAll("[data-field]").forEach((element) => {
        element.textContent = order[element.dataset.field];
    });

    const time = viewModal.querySelector(".delivery-time");
    time.textContent = getDeliveryTime(order);
    fillComposition(viewModal, order);
    viewModal.showModal();
}

function openEdit(order) {
    currentOrder = order;

    editForm.full_name.value = order.full_name;
    editForm.delivery_address.value = order.delivery_address;
    editForm.delivery_type.value = order.delivery_type;
    const time = order.delivery_time || "";
    editForm.delivery_time.value = time.slice(0, 5);
    editForm.phone.value = order.phone;
    editForm.email.value = order.email;
    editForm.comment.value = order.comment || "";

    fillComposition(editModal, order);
    editModal.showModal();
}

function openDelete(order) {
    currentOrder = order;
    deleteModal.showModal();
}

function createCell(text) {
    const cell = document.createElement("td");
    cell.textContent = text;

    return cell;
}

function createButton(icon, title, onClick) {
    const button = document.createElement("button");
    button.type = "button";
    button.title = title;

    const image = document.createElement("i");
    image.classList.add("bi", icon);
    button.append(image);
    button.addEventListener("click", onClick);

    return button;
}

function renderOrders() {
    const body = document.querySelector(".orders tbody");
    body.innerHTML = "";

    orders.forEach((order, index) => {
        const names = getOrderDishes(order).map((dish) => dish.name).join(", ");

        const actions = document.createElement("td");
        actions.classList.add("actions");
        actions.append(
            createButton("bi-eye", "Подробнее", () => openView(order)),
            createButton("bi-pencil", "Редактирование", () => openEdit(order)),
            createButton("bi-trash", "Удаление", () => openDelete(order))
        );

        const row = document.createElement("tr");
        row.append(
            createCell(index + 1),
            createCell(formatDate(order.created_at)),
            createCell(names),
            createCell(getPrice(order) + "₽"),
            createCell(getDeliveryTime(order)),
            actions
        );

        body.append(row);
    });
}

async function loadOrders() {
    orders = await request("orders");
    orders.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    renderOrders();
}

editForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const order = Object.fromEntries(new FormData(editForm));

    if (order.delivery_type === "now") {
        delete order.delivery_time;
    }

    try {
        await request("orders/" + currentOrder.id, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(order)
        });

        editModal.close();
        await loadOrders();
        alert("Заказ успешно изменён");
    } catch (error) {
        alert("Не удалось изменить заказ: " + error.message);
    }
});

deleteModal.querySelector(".delete").addEventListener("click", async () => {
    try {
        await request("orders/" + currentOrder.id, { method: "DELETE" });

        deleteModal.close();
        await loadOrders();
        alert("Заказ успешно удалён");
    } catch (error) {
        alert("Не удалось удалить заказ: " + error.message);
    }
});

document.querySelectorAll(".close").forEach((button) => {
    button.addEventListener("click", () => {
        button.closest("dialog").close();
    });
});

async function showOrders() {
    try {
        await loadDishes();
        await loadOrders();
    } catch (error) {
        alert("Не удалось загрузить заказы: " + error.message);
    }
}

showOrders();
