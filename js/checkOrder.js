function getMessage() {
    const soup = selectedDishes.soup;
    const main = selectedDishes.main;
    const salad = selectedDishes.salad;
    const drink = selectedDishes.drink;
    const dessert = selectedDishes.dessert;

    if (!soup && !main && !salad && !drink && !dessert) {
        return "Ничего не выбрано. Выберите блюда для заказа";
    }
    if (soup && !main && !salad) {
        return "Выберите главное блюдо/салат/стартер";
    }
    if (salad && !soup && !main) {
        return "Выберите суп или главное блюдо";
    }
    if (!soup && !main) {
        return "Выберите главное блюдо";
    }
    if (!drink) {
        return "Выберите напиток";
    }
    return null;
}

function showNotification(message) {
    const oldNotification = document.querySelector(".notification");
    if (oldNotification) {
        oldNotification.remove();
    }

    const notification = document.createElement("div");
    notification.classList.add("notification");

    const text = document.createElement("p");
    text.textContent = message;

    const button = document.createElement("button");
    button.textContent = "Окей 👌";
    button.addEventListener("click", () => {
        notification.remove();
    });

    notification.append(text, button);
    document.body.append(notification);
}

document.querySelector(".order form").addEventListener("submit", (event) => {
    const message = getMessage();

    if (message !== null) {
        event.preventDefault();
        showNotification(message);
    }
});
