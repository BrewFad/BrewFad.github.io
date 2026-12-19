const dishes = [
    {
        keyword: "chicken-soup",
        name: "Куриный суп",
        price: 330,
        category: "soup",
        kind: "meat",
        count: "350 г",
        image: "menu/soups/chicken.jpg"
    },
    {
        keyword: "gazpacho",
        name: "Гаспачо",
        price: 195,
        category: "soup",
        kind: "veg",
        count: "350 г",
        image: "menu/soups/gazpacho.jpg"
    },
    {
        keyword: "mushroom-soup",
        name: "Грибной суп-пюре",
        price: 185,
        category: "soup",
        kind: "veg",
        count: "330 г",
        image: "menu/soups/mushroom_soup.jpg"
    },
    {
        keyword: "norwegian-soup",
        name: "Норвежский суп",
        price: 270,
        category: "soup",
        kind: "fish",
        count: "330 г",
        image: "menu/soups/norwegian_soup.jpg"
    },
    {
        keyword: "ramen",
        name: "Рамен",
        price: 375,
        category: "soup",
        kind: "meat",
        count: "425 г",
        image: "menu/soups/ramen.jpg"
    },
    {
        keyword: "tom-yum",
        name: "Том ям с креветками",
        price: 650,
        category: "soup",
        kind: "fish",
        count: "500 г",
        image: "menu/soups/tomyum.jpg"
    },

    {
        keyword: "cutlets",
        name: "Котлеты из курицы с картофельным пюре",
        price: 225,
        category: "main",
        kind: "meat",
        count: "280 г",
        image: "menu/main_course/chickencutletsandmashedpotatoes.jpg"
    },
    {
        keyword: "fish-rice",
        name: "Рыбная котлета с рисом и спаржей",
        price: 320,
        category: "main",
        kind: "fish",
        count: "270 г",
        image: "menu/main_course/fishrice.jpg"
    },
    {
        keyword: "fried-potato",
        name: "Жареная картошка с грибами",
        price: 150,
        category: "main",
        kind: "veg",
        count: "250 г",
        image: "menu/main_course/friedpotatoeswithmushrooms1.jpg"
    },
    {
        keyword: "lasagna",
        name: "Лазанья",
        price: 385,
        category: "main",
        kind: "meat",
        count: "310 г",
        image: "menu/main_course/lasagna.jpg"
    },
    {
        keyword: "pizza",
        name: "Пицца Маргарита",
        price: 450,
        category: "main",
        kind: "veg",
        count: "470 г",
        image: "menu/main_course/pizza.jpg"
    },
    {
        keyword: "shrimp-pasta",
        name: "Паста с креветками",
        price: 340,
        category: "main",
        kind: "fish",
        count: "280 г",
        image: "menu/main_course/shrimppasta.jpg"
    },

    {
        keyword: "caesar",
        name: "Цезарь с цыпленком",
        price: 370,
        category: "salad",
        kind: "meat",
        count: "220 г",
        image: "menu/salads_starters/caesar.jpg"
    },
    {
        keyword: "caprese",
        name: "Капрезе с моцареллой",
        price: 350,
        category: "salad",
        kind: "veg",
        count: "235 г",
        image: "menu/salads_starters/caprese.jpg"
    },
    {
        keyword: "fries-caesar",
        name: "Картофель фри с соусом Цезарь",
        price: 280,
        category: "salad",
        kind: "veg",
        count: "235 г",
        image: "menu/salads_starters/frenchfries1.jpg"
    },
    {
        keyword: "fries-ketchup",
        name: "Картофель фри с кетчупом",
        price: 260,
        category: "salad",
        kind: "veg",
        count: "235 г",
        image: "menu/salads_starters/frenchfries2.jpg"
    },
    {
        keyword: "egg-salad",
        name: "Корейский салат с овощами и яйцом",
        price: 330,
        category: "salad",
        kind: "veg",
        count: "250 г",
        image: "menu/salads_starters/saladwithegg.jpg"
    },
    {
        keyword: "tuna-salad",
        name: "Салат с тунцом",
        price: 480,
        category: "salad",
        kind: "fish",
        count: "250 г",
        image: "menu/salads_starters/tunasalad.jpg"
    },

    {
        keyword: "apple-juice",
        name: "Яблочный сок",
        price: 90,
        category: "drink",
        kind: "cold",
        count: "300 мл",
        image: "menu/beverages/applejuice.jpg"
    },
    {
        keyword: "carrot-juice",
        name: "Морковный сок",
        price: 110,
        category: "drink",
        kind: "cold",
        count: "300 мл",
        image: "menu/beverages/carrotjuice.jpg"
    },
    {
        keyword: "orange-juice",
        name: "Апельсиновый сок",
        price: 120,
        category: "drink",
        kind: "cold",
        count: "300 мл",
        image: "menu/beverages/orangejuice.jpg"
    },
    {
        keyword: "cappuccino",
        name: "Капучино",
        price: 180,
        category: "drink",
        kind: "hot",
        count: "300 мл",
        image: "menu/beverages/cappuccino.jpg"
    },
    {
        keyword: "green-tea",
        name: "Зеленый чай",
        price: 100,
        category: "drink",
        kind: "hot",
        count: "300 мл",
        image: "menu/beverages/greentea.jpg"
    },
    {
        keyword: "black-tea",
        name: "Черный чай",
        price: 90,
        category: "drink",
        kind: "hot",
        count: "300 мл",
        image: "menu/beverages/tea.jpg"
    },

    {
        keyword: "baklava",
        name: "Пахлава",
        price: 220,
        category: "dessert",
        kind: "medium",
        count: "300 гр",
        image: "menu/desserts/baklava.jpg"
    },
    {
        keyword: "cheesecake",
        name: "Чизкейк",
        price: 240,
        category: "dessert",
        kind: "small",
        count: "125 гр",
        image: "menu/desserts/checheesecake.jpg"
    },
    {
        keyword: "chocolate-cheesecake",
        name: "Шоколадный чизкейк",
        price: 260,
        category: "dessert",
        kind: "small",
        count: "125 гр",
        image: "menu/desserts/chocolatecheesecake.jpg"
    },
    {
        keyword: "chocolate-cake",
        name: "Шоколадный торт",
        price: 270,
        category: "dessert",
        kind: "small",
        count: "140 гр",
        image: "menu/desserts/chocolatecake.jpg"
    },
    {
        keyword: "donuts-3",
        name: "Пончики (3 штуки)",
        price: 410,
        category: "dessert",
        kind: "medium",
        count: "350 гр",
        image: "menu/desserts/donuts2.jpg"
    },
    {
        keyword: "donuts-6",
        name: "Пончики (6 штук)",
        price: 650,
        category: "dessert",
        kind: "large",
        count: "700 гр",
        image: "menu/desserts/donuts.jpg"
    }
];
