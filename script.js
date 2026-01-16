// Корзина (массив выбранных товаров)
let cart = [];

// Текущий товар в модальном окне
let currentModalProduct = null;

// Выбранный размер для текущего товара
let selectedSize = null;

// Активные фильтры
let activeFilters = {
    color: null,
    size: null,
};
// Добавляем категорию в активные фильтры
activeFilters.category = null;

// Номер WhatsApp (без + и пробелов для wa.me)
const WHATSAPP_NUMBER = "996220118075";

// Данные товаров
const products = [
    // 1️⃣ Nike Tech Fleece — Reflective
    {
        id: 1,
        image: "./assets/Nike tech fleece  Reflective  White -белый  М, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — Reflective Белый",
        description: "Reflective\nWhite",
        color: "White",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    {
        id: 2,
        image: "./assets/Nike tech fleece  Reflective   grey- серый  М, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — Reflective Серый",
        description: "Reflective\nGrey",
        color: "Grey",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    {
        id: 3,
        image:
            "./assets/Nike tech fleece  Reflective  Черно -серый   М, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — Reflective Черно-серый",
        description: "Reflective\nЧерно-серый",
        color: "Черно-серый",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    {
        id: 4,
        image:
            "./assets/Nike tech fleece  Reflective  Black - черный  М, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — Reflective Черный",
        description: "Reflective\nBlack",
        color: "Black",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    {
        id: 5,
        image:
            "./assets/Nike tech fleece  Reflective  Blue - голубой  М, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — Reflective Голубой",
        description: "Reflective\nBlue",
        color: "Blue",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    {
        id: 6,
        image:
            "./assets/Nike tech fleece  Reflective  Brown- коричневый  М, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — Reflective Коричневый",
        description: "Reflective\nBrown",
        color: "Brown",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    // 2️⃣ Nike Tech Fleece — Suna World Center C
    {
        id: 7,
        image:
            "./assets/Nike tech fleece  Suna world Center C Черно-серый  М, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — Suna World Center Черно-серый",
        description: "Suna World Center C\nЧерно-серый",
        color: "Черно-серый",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    {
        id: 8,
        image:
            "./assets/Nike tech fleece  Suna world Center C White- Белый  М, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — Suna World Center Белый",
        description: "Suna World Center C\nWhite",
        color: "White",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    {
        id: 9,
        image:
            "./assets/Nike tech fleece  Suna world Center C Great-серый  М, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — Suna World Center  Серый",
        description: "Suna World Center C\nGrey",
        color: "Grey",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    {
        id: 10,
        image:
            "./assets/Nike tech fleece  Suna world Center C Black- Черный М, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — Suna World Center  Черный",
        description: "Suna World Center C\nBlack",
        color: "Black",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    // 3️⃣ Nike Tech Fleece — Nocta (обычная)
    {
        id: 11,
        image:
            "./assets/Nike tech fleece  Nocta Black- черный  М, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — Nocta Серый",
        description: "Nocta\nGrey",
        color: "Grey",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    {
        id: 12,
        image:
            "./assets/Nike tech fleece  Nocta Orange- оранжевый  М, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — Nocta Оранжевый",
        description: "Nocta\nOrange",
        color: "Orange",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    {
        id: 13,
        image:
            "./assets/Nike tech fleece  Nocta Purple- фиолетовый  М, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — Nocta ФИолетовый",
        description: "Nocta\nViolet",
        color: "Violet",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    {
        id: 14,
        image:
            "./assets/Nike tech fleece  Nocta Yellow- желтый  М, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — Nocta Желтый",
        description: "Nocta\nYellow",
        color: "Yellow",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    // 4️⃣ Nike Tech Fleece — Nocta New Season
    {
        id: 15,
        image:
            "./assets/Nike tech fleece  Nocta  new season  Черно серый  М, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — Nocta New Season     Черно-серый",
        description: "Nocta New Season\nЧерно-серый",
        color: "Черно-серый",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    {
        id: 16,
        image:
            "./assets/Nike tech fleece  Nocta  new season  Красный  М, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — Nocta New Season Красный",
        description: "Nocta New Season\nКрасный",
        color: "Красный",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    {
        id: 17,
        image:
            "./assets/Nike tech fleece  Nocta  new season  Темно синий  М, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — Nocta New Season Темно-синий",
        description: "Nocta New Season\nТемно-синий",
        color: "Темно-синий",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    {
        id: 18,
        image:
            "./assets/Nike tech fleece  Nocta  new season  Темно серый  М, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — Nocta New Season Темно-серый",
        description: "Nocta New Season\nТемно-серый",
        color: "Темно-серый",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    {
        id: 19,
        image:
            "./assets/Nike tech fleece  Nocta  new season  Голубой  М, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — Nocta New Season Голубой",
        description: "Nocta New Season\nГолубой",
        color: "Голубой",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    {
        id: 20,
        image:
            "./assets/Nike tech fleece  Nocta  new season  Бежевый  М, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — Nocta New Season Бежевый",
        description: "Nocta New Season\nБежевый",
        color: "Бежевый",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    // 🧥 Nike Tech Fleece — стандартная коллекция
    {
        id: 21,
        image:
            "./assets/белыйтчфлиско.jpeg",
        title: "Nike Tech Fleece — стандартная коллекция Белый",
        description: "Стандартная коллекция\nБелый",
        color: "Белый",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    {
        id: 22,
        image:
            "./assets/Nike tech fleece  Голубой  M, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — стандартная коллекция Голубой",
        description: "Стандартная коллекция\nГолубой",
        color: "Голубой",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    {
        id: 23,
        image:
            "./assets/Nike tech fleece  Бордовый  M, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — стандартная коллекция Бордовый",
        description: "Стандартная коллекция\nБордовый",
        color: "Бордовый",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    {
        id: 24,
        image:
            "./assets/Nike tech fleece  Красный M, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — стандартная коллекция Красный",
        description: "Стандартная коллекция\nКрасный",
        color: "Красный",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    {
        id: 25,
        image:
            "./assets/Nike tech fleece  Зеленый  M, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — стандартная коллекция Зелёный",
        description: "Стандартная коллекция\nЗелёный",
        color: "Зелёный",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    {
        id: 26,
        image:
            "./assets/Nike tech fleece  Серый ◻️ M, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — стандартная коллекция Серый",
        description: "Стандартная коллекция\nСерый",
        color: "Серый",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    {
        id: 27,
        image:
            "./assets/Nike tech fleece  сырый  M, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — стандартная коллекция Серый ",
        description: "Стандартная коллекция\nСерый (сырый)",
        color: "Серый (сырый)",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    {
        id: 28,
        image:
            "./assets/Nike tech fleece  Черный   M, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — стандартная коллекция Чёрный",
        description: "Стандартная коллекция\nЧёрный",
        color: "Чёрный",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    {
        id: 29,
        image:
            "./assets/Nike tech fleece  Черный 🔴 M, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — стандартная коллекция Чёрный 🔴",
        description: "Стандартная коллекция\nЧёрный 🔴",
        color: "Чёрный 🔴",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    {
        id: 30,
        image:
            "./assets/Nike tech fleece  Черно серый  M, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — стандартная коллекция Черно-серый",
        description: "Стандартная коллекция\nЧёрно-серый",
        color: "Чёрно-серый",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    {
        id: 31,
        image:
            "./assets/Nike tech fleece  Черный 🌿 M, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — стандартная коллекция Черный 🌿",
        description: "Стандартная коллекция\nЧерный 🌿",
        color: "Черный 🌿",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    {
        id: 32,
        image:
            "./assets/Nike tech fleece  Темно синий  M, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — стандартная коллекция Темно-синий",
        description: "Стандартная коллекция\nТемно-синий",
        color: "Темно-синий",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    // 🆕 Nike Tech Fleece — New Season
    {
        id: 33,
        image:
            "./assets/Nike tech fleece  New season  Серо голубая  M, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — New Season Серо-голубая",
        description: "New Season\nСеро-голубая",
        color: "Серо-голубая",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    {
        id: 34,
        image:
            "./assets/Nike tech fleece  New season  Черный M, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — New Season Черный",
        description: "New Season\nЧерный",
        color: "Черный",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    {
        id: 35,
        image:
            "./assets/серый.jpeg",
        title: "Nike Tech Fleece — New Season Серая",
        description: "New Season\nСерая",
        color: "Серая",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    {
        id: 36,
        image:
            "./assets/Nike tech fleece  New season  Черно серая  M, L, XL, 2XL.jpeg",
        title: "Nike Tech Fleece — New Season Черно-серая",
        description: "New Season\nЧерно-серая",
        color: "Черно-серая",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
    },
    // ===== Секция: Сумки (bags) — пользователь добавит фото позже =====
    {
        id: 37,
        image: "./assets/NikeHoopsEliteProBasketballBackpackBlack2.jpeg",
        title: "Nike Hoops Elite Pro Basketball Backpack Black",
        description: "Elite Pro Backpack\nBlack",
        color: "Black",
        sizes: "",
        availableSizes: [],
        category: "Bags",
    },
    {
        id: 38,
        image: "./assets/NikeHoopsEliteProBasketballBackpackWhite.jpeg",
        title: "Nike Hoops Elite Pro Basketball Backpack White",
        description: "Elite Pro Backpack\nWhite",
        color: "White",
        sizes: "",
        availableSizes: [],
        category: "Bags",
    },
    {
        id: 39,
        image: "./assets/NikeHoopsEliteProBasketballBackpackNavyBlue.jpeg",
        title: "Nike Hoops Elite Pro Basketball Backpack Navy Blue",
        description: "Elite Pro Backpack\nNavy",
        color: "Navy",
        sizes: "",
        availableSizes: [],
        category: "Bags",
    },
    {
        id: 40,
        image: "./assets/NikeHoopsEliteProBasketballBackpackFiol.jpeg",
        title: "Nike Hoops Elite Pro Basketball Backpack Fiolent",
        description: "Elite Pro Backpack\nFiolent",
        color: "Fiolent",
        sizes: "",
        availableSizes: [],
        category: "Bags",
    },
    {
        id: 41,
        image: "./assets/NikeHoopsEliteProBasketballBackpackPink.jpeg",
        title: "Nike Hoops Elite Pro Basketball Backpack Pink",
        description: "Elite Pro Backpack\nPink",
        color: "Pink",
        sizes: "",
        availableSizes: [],
        category: "Bags",
    },
    {
        id: 42,
        image: "./assets/NikeHoopsEliteProBasketballBackpackPinkWrite.jpeg",
        title: "Nike Hoops Elite Pro Basketball Backpack Pink Write",
        description: "Elite Pro Backpack\nPink Write",
        color: "Pink Write",
        sizes: "",
        availableSizes: [],
        category: "Bags",
    },
    // Восстанавливаем предыдущие 6 сумок (Nike Hoops Elite Max Air / Team Backpack)
    {
        id: 45,
        image: "./assets/TeamBackpackBlack.jpeg",
        title: "Nike Hoops Elite Max Air / Team Backpack Black",
        description: "Team Backpack\nBlack",
        color: "Black",
        sizes: "",
        availableSizes: [],
        category: "Bags",
    },
    {
        id: 46,
        image: "./assets/NikeHoopsEliteMaxAirWhite.jpeg",
        title: "Nike Hoops Elite Max Air / Team Backpack White",
        description: "Team Backpack\nWhite",
        color: "White",
        sizes: "",
        availableSizes: [],
        category: "Bags",
    },
    {
        id: 47,
        image: "./assets/TeamBackpackNavyBlue.jpeg",
        title: "Nike Hoops Elite Max Air / Team Backpack Navy",
        description: "Team Backpack\nNavy",
        color: "Navy",
        sizes: "",
        availableSizes: [],
        category: "Bags",
    },
    {
        id: 48,
        image: "./assets/NikeHoopsEliteMaxAirRed.jpeg",
        title: "Nike Hoops Elite Max Air / Team Backpack Red",
        description: "Team Backpack\nRed",
        color: "Red",
        sizes: "",
        availableSizes: [],
        category: "Bags",
    },
    {
        id: 49,
        image: "./assets/NikeHoopsEliteMaxAirAsmanBlue.jpeg",
        title: "Nike Hoops Elite Max Air / Team Backpack Blue",
        description: "Team Backpack\nBlue",
        color: "Blue",
        sizes: "",
        availableSizes: [],
        category: "Bags",
    },
    {
        id: 50,
        image: "./assets/NikeHoopsEliteMaxAirGray.jpeg",
        title: "Nike Hoops Elite Max Air / Team Backpack Grey",
        description: "Team Backpack\nGrey",
        color: "Grey",
        sizes: "",
        availableSizes: [],
        category: "Bags",
    },
    {
        id: 43,
        image: "./assets/NikeHoopsEliteMaxAirGoldenNike.jpeg",
        title: "Nike Hoops Elite Max Air / Team Backpack Golden Write",
        description: "Elite Pro Backpack\nBlue",
        color: "Blue",
        sizes: "",
        availableSizes: [],
        category: "Bags",
    },
    {
        id: 44,
        image: "./assets/NikeHoopsEliteMaxAirPink.jpeg",
        title: "Nike Hoops Elite Max Air / Team Backpack Tiger Pink",
        description: "Elite Pro Backpack\nOrange",
        color: "Orange",
        sizes: "",
        availableSizes: [],
        category: "Bags",
    },
    {
        id: 46,
        image: "./assets/NikeHoopsEliteMaxAirTigerWhite.jpeg",
        title: "Nike Hoops Elite Max Air / Team Backpack Tiger White",
        description: "Elite Pro Backpack\nOrange",
        color: "Orange",
        sizes: "",
        availableSizes: [],
        category: "Bags",
    },
    {
        id: 51,
        image: "./assets/NikeHoopsEliteProBasketballBackpackAsmanBlue.jpeg",
        title: "Nike Hoops Elite Pro Basketball Backpack Blue",
        description: "Elite Pro Backpack\nBlue",
        color: "Blue",
        sizes: "",
        availableSizes: [],
        category: "Bags",
    },
    {
        id: 52,
        image: "./assets/NikeHoopsEliteProBasketballBackpackGoldenWhire.jpeg",
        title: "Nike Hoops Elite Pro Basketball Golden Black",
        description: "Elite Pro Backpack\nGolden Black",
        color: "Golden Black",
        sizes: "",
        availableSizes: [],
        category: "Bags",
    },

    // Nike Utility Elite Backpack
    {
        id: 53,
        image: "./assets/NikeUtilityEliteBackpackPink.jpeg",
        title: "Nike Utility Elite Backpack Pink",
        description: "Utility Elite Backpack\nPink",
        color: "Pink",
        sizes: "",
        availableSizes: [],
        category: "Bags",
    },
    {
        id: 54,
        image: "./assets/Nike Utility Elite BackpackOrange.jpeg",
        title: "Nike Utility Elite Backpack Orange",
        description: "Utility Elite Backpack\nOrange",
        color: "Orange",
        sizes: "",
        availableSizes: [],
        category: "Bags",
    },
    {
        id: 55,
        image: "./assets/Nike Utility Elite BackpackShinePink.jpeg",
        title: "Nike Utility Elite Backpack Shine Pink",
        description: "Utility Elite Backpack\nShine Pink",
        color: "Shine Pink",
        sizes: "",
        availableSizes: [],
        category: "Bags",
    },
    {
        id: 56,
        image: "./assets/Nike Utility Elite BackpackGray.jpeg",
        title: "Nike Utility Elite Backpack Gray",
        description: "Utility Elite Backpack\nGray",
        color: "Gray",
        sizes: "",
        availableSizes: [],
        category: "Bags",
    },
    {
        id: 57,
        image: "./assets/Nike Utility Elite BackpackWhiteBlack.jpeg",
        title: "Nike Utility Elite Backpack White Black",
        description: "Utility Elite Backpack\nWhite Black",
        color: "White Black",
        sizes: "",
        availableSizes: [],
        category: "Bags",
    },
    {
        id: 58,
        image: "./assets/Nike Utility Elite BackpackBlack.jpeg",
        title: "Nike Utility Elite Backpack Black",
        description: "Utility Elite Backpack\nBlack",
        color: "Black",
        sizes: "",
        availableSizes: [],
        category: "Bags",
    },
    {
        id: 59,
        image: "./assets/Nike Utility Elite BackpackBlack-Pink.jpeg",
        title: "Nike Utility Elite Backpack Black-Pink",
        description: "Utility Elite Backpack\nBlack-Pink",
        color: "Black-Pink",
        sizes: "",
        availableSizes: [],
        category: "Bags",
    },
    {
        id: 60,
        image: "./assets/Nike Utility Elite BackpackBlack-Gray.jpeg",
        title: "Nike Utility Elite Backpack Black-Gray",
        description: "Utility Elite Backpack\nBlack-Gray",
        color: "Black-Gray",
        sizes: "",
        availableSizes: [],
        category: "Bags",
    },
    {
        id: 61,
        image: "./assets/Nike Utility Elite Backpacklack-yellow.jpeg",
        title: "Nike Utility Elite Backpack Black-Yellow",
        description: "Utility Elite Backpack\nBlack-Yellow",
        color: "Black-Yellow",
        sizes: "",
        availableSizes: [],
        category: "Bags",
    },
    {
        id: 62,
        image: "./assets/Nike Utility Elite Backpack Blue-Orange.jpeg",
        title: "Nike Utility Elite Backpack Blue-Orange",
        description: "Utility Elite Backpack\nBlue-Orange",
        color: "Blue-Orange",
        sizes: "",
        availableSizes: [],
        category: "Bags",
    },
    {
        id: 63,
        image: "./assets/Nike Utility Elite Backpack Red.jpeg",
        title: "Nike Utility Elite Backpack Red",
        description: "Utility Elite Backpack\nRed",
        color: "Red",
        sizes: "",
        availableSizes: [],
        category: "Bags",
    },
    {
        id: 70,
        image: "./assets/Nike tech fleece  Nocta  Только Вверх - Флиска  Бежевый.jpeg",
        title: "Nike tech fleece  Nocta  Только Вверх - Флиска  Бежевый",
        description: "Nocta\nBeige",
        color: "Beige",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S", "M", "L", "XL", "2XL"],
        category: "Только Вверх",
    },
    {
        id: 71,
        image: "./assets/Nike tech fleece  Nocta  Только Вверх - Флиска  Красный.jpeg",
        title: "Nike tech fleece  Nocta  Только Вверх - Флиска  Красный",
        description: "Nocta\nRed",
        color: "Red",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S, M, L, XL, 2XL"],
        category: "Только Вверх",
    },
    {
        id: 72,
        image: "./assets/Nike tech fleece  Nocta  Только Вверх - Флиска  Серый.jpeg",
        title: "Nike tech fleece  Nocta  Только Вверх - Флиска  Серый",
        description: "Nocta\nGrey",
        color: "Grey",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S, M, L, XL, 2XL"],
        category: "Только Вверх",
    },
    {
        id: 73,
        image: "./assets/Nike tech fleece  Nocta  Только Вверх - Флиска  Синий.jpeg",
        title: "Nike tech fleece  Nocta  Только Вверх - Флиска  Синий",
        description: "Nocta\nBlue",
        color: "Blue",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S, M, L, XL, 2XL"],
        category: "Только Вверх",
    },
    {
        id: 74,
        image: "./assets/Nike tech fleece  Nocta  Только Вверх - Флиска  Черно серый.jpeg",
        title: "Nike tech fleece  Nocta  Только Вверх - Флиска Черно-серый",
        description: "Nocta\nBlack-Grey",
        color: "Black-Grey",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S, M, L, XL, 2XL"],
        category: "Только Вверх",
    },
    {
        id: 75,
        image: "./assets/Nike tech fleece  Nocta  Только Вверх - Флиска  Черно-Красный.jpeg",
        title: "Nike tech fleece  Nocta  Только Вверх - Флиска Черно-Красный",
        description: "Nocta\nBlack-Red",
        color: "Black-Red",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S, M, L, XL, 2XL"],
        category: "Только Вверх",
    },
    {
        id: 76,
        image: "./assets/Nike tech fleece  Nocta  Только Вверх - Флиска  Черно-Синий.jpeg",
        title: "Nike tech fleece  Nocta  Только Вверх - Флиска  Черно-Синий",
        description: "Nocta\nBlack-Blue",
        color: "Black-Blue",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S, M, L, XL, 2XL"],
        category: "Только Вверх",
    },
    {
        id: 77,
        image: "./assets/Nike tech fleece  Reflective  Только Вверх - Флиска  Черный.jpeg",
        title: "Nike tech fleece  Nocta  Только Вверх - Флиска  Черный",
        description: "Nocta\nBlack",
        color: "Black",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S, M, L, XL, 2XL"],
        category: "Только Вверх",
    },
    {
        id: 78,
        image: "./assets/Nike tech fleece  Suna World Central C Только Вверх - Флиска  Черный .jpeg",
        title: "Nike tech fleece  Nocta  Только Вверх - Флиска Черный",
        description: "Nocta\nBlack",
        color: "Black",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S, M, L, XL, 2XL"],
        category: "Только Вверх",
    },
    {
        id: 79,
        image: "./assets/Nike tech fleece  Только Вверх - Флиска  Черный.jpeg",
        title: "Nike tech fleece  Nocta  Только Вверх - Флиска  Черный",
        description: "Nocta\nBlack",
        color: "Black",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S, M, L, XL, 2XL"],
        category: "Только Вверх",
    },
    {
        id: 80,
        image: "./assets/WhatsApp Image 2026-01-15 at 18.34.08.jpeg",
        title: "Nike tech fleece  Nocta  Только Вверх - Флиска  Синий",
        description: "Nocta\nСиний",
        color: "Синий",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S, M, L, XL, 2XL"],
        category: "Только Вверх",
    },
    {
        id: 81,
        image: "./assets/WhatsApp Image 2026-01-15 at 18.34.09 (1).jpeg",
        title: "Nike tech fleece  Nocta  Только Вверх - Флиска  Черно Белый",
        description: "Nocta\nBlack-White",
        color: "Black-White",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S, M, L, XL, 2XL"],
        category: "Только Вверх",
    },
    {
        id: 82,
        image: "./assets/WhatsApp Image 2026-01-15 at 18.34.09.jpeg",
        title: "Nike tech fleece  Nocta  Только Вверх - Флиска Синий",
        description: "Nocta\nBlue",
        color: "Blue",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S, M, L, XL, 2XL"],
        category: "Только Вверх",
    },
    {
        id: 83,
        image: "./assets/WhatsApp Image 2026-01-15 at 18.34.10.jpeg",
        title: "Nike tech fleece  Nocta  Только Вверх - Флиска Красный",
        description: "Nocta\nRed",
        color: "Red",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S, M, L, XL, 2XL"],
        category: "Только Вверх",
    },
    {
        id: 84,
        image: "./assets/WhatsApp Image 2026-01-15 at 18.34.20.jpeg",
        title: "Nike tech fleece  Nocta  Только Вверх - Флиска Белый",
        description: "Nocta\nWhite",
        color: "White",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S, M, L, XL, 2XL"],
        category: "Только Вверх",
    },
    {
        id: 85,
        image: "./assets/WhatsApp Image 2026-01-15 at 18.37.19 (1).jpeg",
        title: "Nike tech fleece  Nocta  Только Вверх - Флиска Фиолетовый",
        description: "Nocta\nPurple",
        color: "Purple",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S, M, L, XL, 2XL"],
        category: "Только Вверх",
    },
    {
        id: 86,
        image: "./assets/WhatsApp Image 2026-01-15 at 18.37.19.jpeg",
        title: "Nike tech fleece  Nocta  Только Вверх - Флиска Зеленый",
        description: "Nocta\nGreen",
        color: "Green",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S, M, L, XL, 2XL"],
        category: "Только Вверх",
    },
    {
        id: 87,
        image: "./assets/WhatsApp Image 2026-01-15 at 18.37.20 (1).jpeg",
        title: "Nike tech fleece  Nocta  Только Вверх - Флиска Черный",
        description: "Nocta\nBlack",
        color: "Black",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S, M, L, XL, 2XL"],
        category: "Только Вверх",
    },
    {
        id: 88,
        image: "./assets/WhatsApp Image 2026-01-15 at 18.37.20.jpeg",
        title: "Nike tech fleece  Nocta  Только Вверх - Флиска Голубой",
        description: "Nocta\nBlue",
        color: "Blue",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S, M, L, XL, 2XL"],
        category: "Только Вверх",
    },
    {
        id: 89,
        image: "./assets/WhatsApp Image 2026-01-15 at 18.37.21 (1).jpeg",
        title: "Nike tech fleece  Nocta  Только Вверх - Флиска Черно-Серый",
        description: "Nocta\nBlack-Grey",
        color: "Black-Grey",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S, M, L, XL, 2XL"],
        category: "Только Вверх",
    },
    {
        id: 90,
        image: "./assets/WhatsApp Image 2026-01-15 at 18.37.21 (2).jpeg",
        title: "Nike tech fleece  Nocta  Только Вверх - Флиска Серый",
        description: "Nocta\nGrey",
        color: "Grey",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S, M, L, XL, 2XL"],
        category: "Только Вверх",
    },
    {
        id: 91,
        image: "./assets/WhatsApp Image 2026-01-15 at 18.37.21.jpeg",
        title: "Nike tech fleece  Nocta  Только Вверх - Флиска Серо-Голубой",
        description: "Nocta\nGrey-Blue",
        color: "Grey-Blue",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S, M, L, XL, 2XL"],
        category: "Только Вверх",
    },
    {
        id: 92,
        image: "./assets/WhatsApp Image 2026-01-15 at 18.37.22.jpeg",
        title: "Nike tech fleece  Nocta  Только Вверх - Флиска Черно",
        description: "Nocta\nGrey",
        color: "Grey",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S, M, L, XL, 2XL"],
        category: "Только Вверх",
    },
    {
        id: 93,
        image: "./assets/WhatsApp Image 2026-01-15 at 18.38.06.jpeg",
        title: "Nike Tech Fleece Pullover Hoodie + Tech Fleece Pants Серый",
        description: "Nocta\nGrey",
        color: "Grey",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S, M, L, XL, 2XL"],
        category: "",
    },
    {
        id: 94,
        image: "./assets/WhatsApp Image 2026-01-15 at 18.38.06 (1).jpeg",
        title: "Nike Tech Fleece Pullover Hoodie + Tech Fleece Jogger Pants Черный",
        description: "Nocta\nBlack",
        color: "Black",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S, M, L, XL, 2XL"],
        category: "",
    },
    {
        id: 95,
        image: "./assets/WhatsApp Image 2026-01-15 at 18.39.28.jpeg",
        title: "Nike Tech Fleece Pullover Hoodie + Tech Fleece Jogger Pants Серый",
        description: "Nocta\nGrey",
        color: "Grey",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S, M, L, XL, 2XL"],
        category: "",
    },
    {
        id: 96,
        image: "./assets/WhatsApp Image 2026-01-15 at 18.39.29 (1).jpeg",
        title: "Nike Tech Fleece Pullover Hoodie + Tech Fleece Jogger Pants Зеленый",
        description: "Nocta\nGreen",
        color: "Green",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S, M, L, XL, 2XL"],
        category: "",
    },
    {
        id: 97,
        image: "./assets/WhatsApp Image 2026-01-15 at 18.39.29 (2).jpeg",
        title: "Nike Tech Fleece Pullover Hoodie + Tech Fleece Jogger Pants Синий",
        description: "Nocta\nBlue",
        color: "Blue",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S, M, L, XL, 2XL"],
        category: "",
    },
    {
        id: 98,
        image: "./assets/WhatsApp Image 2026-01-15 at 18.39.28.jpeg",
        title: "Nike Tech Fleece Pullover Hoodie + Tech Fleece Jogger Pants Серый",
        description: "Nocta\nGrey",
        color: "Grey",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S, M, L, XL, 2XL"],
        category: "",
    },
    {
        id: 99,
        image: "./assets/WhatsApp Image 2026-01-15 at 18.39.30.jpeg",
        title: "Nike Tech Fleece Pullover Hoodie + Tech Fleece Jogger Pants Коричневый",
        description: "Nocta\nBrown",
        color: "Brown",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S, M, L, XL, 2XL"],
        category: "",
    },
    {
        id: 100,
        image: "./assets/WhatsApp Image 2026-01-15 at 18.39.29.jpeg",
        title: "Nike Tech Fleece Pullover Hoodie + Tech Fleece Jogger Pants Черный",
        description: "Nocta\nBlack",
        color: "Black",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S, M, L, XL, 2XL"],
        category: "",
    },
    // Добавляем в массив products, например, после существующих товаров Burberry (id 200-202)
    {
        id: 204,
        image: "./assetsBurberry/Burberry  Зип Худи  Синий .jpeg",
        title: "Burberry Зип Худи Синий",
        description: "Зип Худи\nСиний",
        color: "Синий",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S", "M", "L", "XL", "2XL"],
        category: "Zip hoodie",
        brand: "Burberry"
    },
    {
        id: 205,
        image: "./assetsBurberry/Burberry  Зип Худи  Черный .jpeg",
        title: "Burberry Зип Худи Черный",
        description: "Зип Худи\nЧерный",
        color: "Черный",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S", "M", "L", "XL", "2XL"],
        category: "Zip hoodie",
        brand: "Burberry"
    },
    {
        id: 206,
        images: [
            "./assetsBurberry/Burberry  Куртка  Total black 1 фотка.jpeg",
            "./assetsBurberry/Burberry  Куртка  Total black 2 фотка.jpeg",
            "./assetsBurberry/Burberry  Куртка  Total black 3 фотка.jpeg"
        ],
        title: "Burberry Куртка Total Black",
        description: "Куртка\nTotal Black",
        color: "Black",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
        category: "Jacket",
        brand: "Burberry"
    },
    {
        id: 207,
        images: [
            "./assetsBurberry/Burberry  Куртка  Бежевый  (Рукава съемные) 1фотка.jpeg",
            "./assetsBurberry/Burberry  Куртка  Бежевый  (Рукава съемные) 2фотка.jpeg",
            "./assetsBurberry/Burberry  Куртка  Бежевый  (Рукава съемные)3фотка.jpeg"
        ],
        title: "Burberry Куртка Бежевый (Рукава съемные)",
        description: "Куртка (Рукава съемные)\nБежевый",
        color: "Бежевый",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
        category: "Jacket",
        brand: "Burberry"
    },
    {
        id: 208,
        images: [
            "./assetsBurberry/Burberry  Куртка  Черная  (Рукава съемные) 1фотка.jpeg",
            "./assetsBurberry/Burberry  Куртка  Черная  (Рукава съемные) 2 фотка.jpeg",
            "./assetsBurberry/Burberry  Куртка  Черная  (Рукава съемные) 3фотка.jpeg"
        ],
        title: "Burberry Куртка Черная (Рукава съемные)",
        description: "Куртка (Рукава съемные)\nЧерная",
        color: "Черный",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
        category: "Jacket",
        brand: "Burberry"
    },
    {
        id: 209,
        image: "./assetsBurberry/Burberry  Ремень  Стандарт бежевый.jpeg",
        title: "Burberry Ремень Стандарт Бежевый",
        description: "Ремень\nБежевый",
        color: "Бежевый",
        sizes: "",
        availableSizes: [],
        category: "Belt",
        brand: "Burberry"
    },
    {
        id: 210,
        image: "./assetsBurberry/Burberry  Ремень  Черный.jpeg",
        title: "Burberry Ремень Черный",
        description: "Ремень\nЧерный",
        color: "Черный",
        sizes: "",
        availableSizes: [],
        category: "Belt",
        brand: "Burberry"
    },
    {
        id: 211,
        image: "./assetsBurberry/Burberry  Свитер   Серый .jpeg",
        title: "Burberry Свитер Серый",
        description: "Свитер\nСерый",
        color: "Серый",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S", "M", "L", "XL", "2XL"],
        category: "Sweater",
        brand: "Burberry"
    },
    {
        id: 212,
        image: "./assetsBurberry/Burberry  Свитер  Черный .jpeg",
        title: "Burberry Свитер Черный",
        description: "Свитер\nЧерный",
        color: "Черный",
        sizes: "Размеры: S, M, L, XL, 2XL",
        availableSizes: ["S", "M", "L", "XL", "2XL"],
        category: "Sweater",
        brand: "Burberry"
    },
    {
        id: 213,
        image: "./assetsBurberry/Burberry  Шапка  Синий.jpeg",
        title: "Burberry Шапка Синий",
        description: "Шапка\nСиний",
        color: "Синий",
        sizes: "",
        availableSizes: [],
        category: "Hat",
        brand: "Burberry"
    },
    {
        id: 214,
        image: "./assetsBurberry/Burberry  Шапка  Черный .jpeg",
        title: "Burberry Шапка Черный",
        description: "Шапка\nЧерный",
        color: "Черный",
        sizes: "",
        availableSizes: [],
        category: "Hat",
        brand: "Burberry"
    },
    {
        id: 215,
        image: "./assetsBurberry/Burberry  Шапка Серый.jpeg",
        title: "Burberry Шапка Серый",
        description: "Шапка\nСерый",
        color: "Серый",
        sizes: "",
        availableSizes: [],
        category: "Hat",
        brand: "Burberry"
    },
    {
        id: 216,
        image: "./assetsBurberry/Burberry  Шарф  Бежевый.jpeg",
        title: "Burberry Шарф Бежевый",
        description: "Шарф\nБежевый",
        color: "Бежевый",
        sizes: "",
        availableSizes: [],
        category: "Scarf",
        brand: "Burberry"
    },
    {
        id: 217,
        image: "./assetsBurberry/Burberry  Шарф  Черный.jpeg",
        title: "Burberry Шарф Черный",
        description: "Шарф\nЧерный",
        color: "Черный",
        sizes: "",
        availableSizes: [],
        category: "Scarf",
        brand: "Burberry"
    },
    {
        id: 218,
        images: [
            "./assetsBurberry/Burberry  Зип Худи  Серый  1 фотка.jpeg",
            "./assetsBurberry/Burberry  Зип Худи  Серый 2фотка.jpeg",
        ],
        title: "Burberry Куртка Total Grey",
        description: "Куртка\nTotal Grey",
        color: "Grey",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
        category: "Jacket",
        brand: "Burberry"
    },
    {
        id: 219,
        images: [
            "./assetsBurberry/Burberry  Куртка   Черный 1 фотка.jpeg",
            "./assetsBurberry/Burberry  Куртка   Черный 2фотка.jpeg",
            "./assetsBurberry/Burberry  Куртка   Черный  3фотка.jpeg"
        ],
        title: "Burberry Куртка Total Black",
        description: "Куртка\nTotal Black",
        color: "Black",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
        category: "Jacket",
        brand: "Burberry"
    },
    // Добавляем после существующего массива products, но ДО следующих функций
    // Например, после строки: const products = [ ... ];

    {
        id: 300, // Начинаем с номера, которого еще нет
        images: [
            "./assetsMoncler/Moncler  Jacket Серый 1фотка.jpeg",
            "./assetsMoncler/Moncler  Jacket Серый 2фотка.jpeg",
        ],
        title: "Moncler Куртка Серая",
        description: "Теплая куртка Moncler\nСерый цвет",
        color: "Серый",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
        category: "Jacket",
        brand: "Moncler"
    },
    {
        id: 301,
        images: [
            "./assetsMoncler/Moncler  Jacket  Черный .jpeg",
        ],
        title: "Moncler Куртка Черная",
        description: "Теплая куртка Moncler\nЧерный цвет",
        color: "Черный",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
        category: "Jacket",
        brand: "Moncler"
    },
    {
        id: 302,
        image: "./assetsMoncler/Moncler  Двойка   Черный .jpeg",
        title: "Moncler Двойка Черная",
        description: "Комплект Moncler\nЧерный цвет",
        color: "Черный",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
        category: "Tracksuit",
        brand: "Moncler"
    },
    {
        id: 303,
        image: "./assetsMoncler/Moncler  Двойка Серый.jpeg",
        title: "Moncler Двойка Серая",
        description: "Комплект Moncler\nСерый цвет",
        color: "Серый",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
        category: "Tracksuit",
        brand: "Moncler"
    },
    {
        id: 304,
        image: "./assetsMoncler/Moncler  Зип Худи Синий.jpeg",
        title: "Moncler Зип Худи Синий",
        description: "Зип худи Moncler\nСиний цвет",
        color: "Синий",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
        category: "Zip hoodie",
        brand: "Moncler"
    },
    {
        id: 305,
        image: "./assetsMoncler/Moncler  Зип Худи Черный .jpeg",
        title: "Moncler Зип Худи Черный",
        description: "Зип худи Moncler\nЧерный цвет",
        color: "Черный",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
        category: "Zip hoodie",
        brand: "Moncler"
    },
    {
        id: 306,
        images: [
            "./assetsMoncler/Moncler  Кардиган  Черный.jpeg",
            "./assetsMoncler/Moncler  Кардиган  Черный 2 фотка.jpeg"
        ],
        title: "Moncler Кардиган Черный",
        description: "Кардиган Moncler\nЧерный цвет",
        color: "Черный",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
        category: "Cardigan",
        brand: "Moncler"
    },
    {
        id: 307,
        image: "./assetsMoncler/Moncler  Свитшот  Белый .jpeg",
        title: "Moncler Свитшот Белый",
        description: "Свитшот Moncler\nБелый цвет",
        color: "Белый",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
        category: "Sweater",
        brand: "Moncler"
    },
    {
        id: 308,
        image: "./assetsMoncler/Moncler  Свитшот  Белый -ЧерныйМ.jpeg",
        title: "Moncler Свитшот Белый-Черный",
        description: "Свитшот Moncler\nБело-черный",
        color: "Бело-черный",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
        category: "Sweater",
        brand: "Moncler"
    },
    {
        id: 309,
        image: "./assetsMoncler/Moncler  Свитшот  Черный.jpeg",
        title: "Moncler Свитшот Черный",
        description: "Свитшот Moncler\nЧерный цвет",
        color: "Черный",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
        category: "Sweater",
        brand: "Moncler"
    },
    {
        id: 310,
        image: "./assetsMoncler/Moncler  Свитшот  Черный-Белый М.jpeg",
        title: "Moncler Свитшот Черный-Белый",
        description: "Свитшот Moncler\nЧерно-белый",
        color: "Черно-белый",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
        category: "Sweater",
        brand: "Moncler"
    },
    {
        id: 311,
        image: "./assetsMoncler/Moncler  Т- Shirt  Белый.jpeg",
        title: "Moncler Футболка Белая",
        description: "Футболка Moncler\nБелый цвет",
        color: "Белый",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
        category: "T-shirt",
        brand: "Moncler"
    },
    {
        id: 312,
        image: "./assetsMoncler/Moncler  Т- Shirt  Черный.jpeg",
        title: "Moncler Футболка Черная",
        description: "Футболка Moncler\nЧерный цвет",
        color: "Черный",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
        category: "T-shirt",
        brand: "Moncler"
    },
    {
        id: 313,
        image: "./assetsMoncler/Moncler  Шапка  Бежевый  (Помпон съемный).jpeg",
        title: "Moncler Шапка Бежевая (Помпон съемный)",
        description: "Шапка Moncler\nБежевый цвет",
        color: "Бежевый",
        sizes: "Один размер",
        availableSizes: ["One Size"],
        category: "Hat",
        brand: "Moncler"
    },
    {
        id: 314,
        image: "./assetsMoncler/Moncler  Шапка  Белый  (Помпон съемный).jpeg",
        title: "Moncler Шапка Белая (Помпон съемный)",
        description: "Шапка Moncler\nБелый цвет",
        color: "Белый",
        sizes: "Один размер",
        availableSizes: ["One Size"],
        category: "Hat",
        brand: "Moncler"
    },
    {
        id: 315,
        image: "./assetsMoncler/Moncler  Шапка  Белый.jpeg",
        title: "Moncler Шапка Белая",
        description: "Шапка Moncler\nБелый цвет",
        color: "Белый",
        sizes: "Один размер",
        availableSizes: ["One Size"],
        category: "Hat",
        brand: "Moncler"
    },
    {
        id: 316,
        image: "./assetsMoncler/Moncler  Шапка  Серый.jpeg",
        title: "Moncler Шапка Серая",
        description: "Шапка Moncler\nСерый цвет",
        color: "Серый",
        sizes: "Один размер",
        availableSizes: ["One Size"],
        category: "Hat",
        brand: "Moncler"
    },
    {
        id: 317,
        image: "./assetsMoncler/Moncler  Шапка Серый  (Помпон съемный).jpeg",
        title: "Moncler Шапка Серая (Помпон съемный)",
        description: "Шапка Moncler\nСерый цвет",
        color: "Серый",
        sizes: "Один размер",
        availableSizes: ["One Size"],
        category: "Hat",
        brand: "Moncler"
    },
    {
        id: 318,
        image: "./assetsMoncler/Moncler  Шапка  Черный.jpeg",
        title: "Moncler Шапка Черная",
        description: "Шапка Moncler\nЧерный цвет",
        color: "Черный",
        sizes: "Один размер",
        availableSizes: ["One Size"],
        category: "Hat",
        brand: "Moncler"
    },
    {
        id: 319,
        image: "./assetsMoncler/Moncler  Шапка  Черный  (Помпон съемный).jpeg",
        title: "Moncler Шапка Черная (Помпон съемный)",
        description: "Шапка Moncler\nЧерный цвет",
        color: "Черный",
        sizes: "Один размер",
        availableSizes: ["One Size"],
        category: "Hat",
        brand: "Moncler"
    },
    {
        id: 320,
        image: "./assetsMoncler/Moncler  Штаны  Серый.jpeg",
        title: "Moncler Штаны Серые",
        description: "Штаны Moncler\nСерый цвет",
        color: "Серый",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
        category: "Pants",
        brand: "Moncler"
    },
    {
        id: 321,
        image: "./assetsMoncler/Moncler  Штаны  Черный.jpeg",
        title: "Moncler Штаны Черные",
        description: "Штаны Moncler\nЧерный цвет",
        color: "Черный",
        sizes: "Размеры: M, L, XL, 2XL",
        availableSizes: ["M", "L", "XL", "2XL"],
        category: "Pants",
        brand: "Moncler"
    },

    // Пример нового бренда:
    {
        id: 400, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  T - shirt  Белая  Розовые Кубики.jpeg",
            "./assetsStussy/Stussy  T - shirt  Белая  Розовые Кубики.jpeg 2Фотка.jpeg"
        ],
        title: "Stussy Футболка Белая Розовые Кубики",
        description: "Описание товара\nБелая футболка с розовыми кубиками",
        color: "Белый",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "T-shirt",
        brand: "Stussy"
    },
    {
        id: 401, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  T- shirt  Белая.jpeg",
            "./assetsStussy/Stussy  T- shirt  Белый 2 Фотка.jpeg"
        ],
        title: "Stussy Футболка Белая ",
        description: "Описание товара\nБелая футболка ",
        color: "Белый",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "T-shirt",
        brand: "Stussy"
    },
    {
        id: 402, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  T- shirt  Белый 8 1фотка.jpeg",
            "./assetsStussy/Stussy  T- shirt  Белый 8.jpeg"
        ],
        title: "Stussy Футболка Белая ",
        description: "Описание товара\nБелая футболка ",
        color: "Белый",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "T-shirt",
        brand: "Stussy"
    },
    {
        id: 403, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  T- shirt  Белый.jpeg",
        ],
        title: "Stussy Футболка Белая ",
        description: "Описание товара\nБелая футболка ",
        color: "Белый",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "T-shirt",
        brand: "Stussy"
    },
    {
        id: 404, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  T- shirt  Голубой.jpeg",
        ],
        title: "Stussy Футболка Голубая ",
        description: "Описание товара\nГолубая футболка ",
        color: "Голубой",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "T-shirt",
        brand: "Stussy"
    },
    {
        id: 405, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  T- shirt  Серый.jpeg",
        ],
        title: "Stussy Футболка Серая ",
        description: "Описание товара\nСерая футболка ",
        color: "Серый",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "T-shirt",
        brand: "Stussy"
    },
    {
        id: 406, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  T- shirt  Синий.jpeg",
        ],
        title: "Stussy Футболка Синяя ",
        description: "Описание товара\nСиняя футболка ",
        color: "Синий",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "T-shirt",
        brand: "Stussy"
    },
    {
        id: 407, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  T- shirt  Темно Синий.jpeg",
        ],
        title: "Stussy Футболка Темно Синяя ",
        description: "Описание товара\nТемно Синяя футболка ",
        color: "Темно Синий",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "T-shirt",
        brand: "Stussy"
    },
    {
        id: 408, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  T- Shirt  Черная.jpeg",
            "./assetsStussy/Stussy  T- Shirt  Черный 2Фотка.jpeg"
        ],
        title: "Stussy Футболка Черная ",
        description: "Описание товара\nЧерная футболка с кубиками ",
        color: "Черный",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "T-shirt",
        brand: "Stussy"
    },
    {
        id: 409, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  T- shirt  Черный .jpeg",
            "./assetsStussy/Stussy  T- shirt  Черный  2Фотка.jpeg",
        ],
        title: "Stussy Футболка Черная ",
        description: "Описание товара\nЧерная футболка ",
        color: "Черный",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "T-shirt",
        brand: "Stussy"
    },
    {
        id: 410, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  T- shirt  Черный 8 1фотка.jpeg",
            "./assetsStussy/Stussy  T- shirt  Черный 8 2фотка.jpeg",
        ],
        title: "Stussy Футболка Черная 8 ",
        description: "Описание товара\nЧерная футболка 8",
        color: "Черный",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "T-shirt",
        brand: "Stussy"
    },
    {
        id: 411, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  T- shirt  Черный Скорпион.jpeg",
        ],
        title: "Stussy Футболка Черная Скорпион ",
        description: "Описание товара\nЧерная футболка Скорпион",
        color: "Черный",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "T-shirt",
        brand: "Stussy"
    },
    {
        id: 412, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  Зип Худи Бежевый.jpeg",
        ],
        title: "Stussy Зип Худи Бежевый ",
        description: "Описание товара\nБежевый зип худи",
        color: "Бежевый",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Zip hoodie",
        brand: "Stussy"
    },
    {
        id: 413, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  Зип Худи Белый.jpeg",
        ],
        title: "Stussy Зип Худи Белый ",
        description: "Описание товара\nБелый зип худи",
        color: "Белый",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Zip hoodie",
        brand: "Stussy"
    },
    {
        id: 414, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  Зип Худи Серый.jpeg",
        ],
        title: "Stussy Зип Худи Серый",
        description: "Описание товара\nСерый зип худи",
        color: "Серый",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Zip hoodie",
        brand: "Stussy"
    },
    {
        id: 415, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  Зип Худи Черный.jpeg",
        ],
        title: "Stussy Зип Худи Черный",
        description: "Описание товара\nЧерный зип худи",
        color: "Черный",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Zip hoodie",
        brand: "Stussy"
    },
    {
        id: 416, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  Свитшот  Белый.jpeg",
            "./assetsStussy/Stussy  Свитшот  Белый 2 Фотка.jpeg",
        ],
        title: "Stussy Свитшот Белый",
        description: "Описание товара\nБелый свитшот",
        color: "Белый",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Sweater",
        brand: "Stussy"
    },
    {
        id: 417, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  Свитшот Черный.jpeg",
            "./assetsStussy/Stussy  Свитшот Черный 2фотка.jpeg",
        ],
        title: "Stussy Свитшот Черный",
        description: "Описание товара\nЧерный свитшот",
        color: "Черный",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Sweater",
        brand: "Stussy"
    },
    {
        id: 418, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  Худи Белый .jpeg",
        ],
        title: "Stussy Худи Белый",
        description: "Описание товара\nБелый худи",
        color: "Белый",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Hoodie",
        brand: "Stussy"
    },
    {
        id: 419, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  Худи Белый 8.jpeg",
        ],
        title: "Stussy Худи Белый 8",
        description: "Описание товара\nБелый худи 8",
        color: "Белый",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Hoodie",
        brand: "Stussy"
    },
    {
        id: 420, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  Худи Белый Кубики.jpeg",
        ],
        title: "Stussy Худи Белый Кубики",
        description: "Описание товара\nБелый худи Белые Кубики",
        color: "Белый",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Hoodie",
        brand: "Stussy"
    },
    {
        id: 421, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  Худи Белый Розовые Кубики.jpeg",
        ],
        title: "Stussy Худи Белый Розовые Кубики",
        description: "Описание товара\nБелый худи Розовые Кубики",
        color: "Белый",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Hoodie",
        brand: "Stussy"
    },
    {
        id: 422, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  Худи Белый.jpeg",
        ],
        title: "Stussy Худи Белый ",
        description: "Описание товара\nБелый худи ",
        color: "Белый",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Hoodie",
        brand: "Stussy"
    },
    {
        id: 423, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  Худи Синий.jpeg",
        ],
        title: "Stussy Худи Синий",
        description: "Описание товара\nСиний худи ",
        color: "Синий",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Hoodie",
        brand: "Stussy"
    },
    {
        id: 424, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  Худи Чёрный.jpeg",
        ],
        title: "Stussy Худи Черный",
        description: "Описание товара\nЧерный худи ",
        color: "Черный",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Hoodie",
        brand: "Stussy"
    },
    {
        id: 425, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  Худи Чёрный .jpeg",
        ],
        title: "Stussy Худи Черный",
        description: "Описание товара\nЧерный худи ",
        color: "Черный",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Hoodie",
        brand: "Stussy"
    },
    {
        id: 426, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  Худи Чёрный 8.jpeg",
        ],
        title: "Stussy Худи Черный 8",
        description: "Описание товара\nЧерный худи 8 ",
        color: "Черный",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Hoodie",
        brand: "Stussy"
    },
    {
        id: 427, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  Худи Чёрный Кубики.jpeg",
        ],
        title: "Stussy Худи Черный Кубики",
        description: "Описание товара\nЧерный худи Кубики ",
        color: "Черный",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Hoodie",
        brand: "Stussy"
    },
    {
        id: 428, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  Худи Чёрный Кубики.jpeg",
        ],
        title: "Stussy Худи Черный Кубики",
        description: "Описание товара\nЧерный худи Кубики ",
        color: "Черный",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Hoodie",
        brand: "Stussy"
    },
    {
        id: 429, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  Худи Черный.jpeg",
        ],
        title: "Stussy Худи Черный ",
        description: "Описание товара\nЧерный худи",
        color: "Черный",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Hoodie",
        brand: "Stussy"
    },
    {
        id: 430, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  Худи Чёрный.jpeg",
        ],
        title: "Stussy Худи Черный ",
        description: "Описание товара\nЧерный худи",
        color: "Черный",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Hoodie",
        brand: "Stussy"
    },
    {
        id: 431, // следующий номер после Moncler
        images: [
            "./assetsStussy/Свитшот  Stussy  Черный.jpeg",
        ],
        title: "Stussy СвитшотЧерный ",
        description: "Описание товара\nЧерный свитшот",
        color: "Черный",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Sweater",
        brand: "Stussy"
    },
    {
        id: 432, // следующий номер после Moncler
        images: [
            "./assetsStussy/Свитшот  Stussy  Черный Желтые Кубики.jpeg",
        ],
        title: "Stussy Свитшот Черный Желтые Кубики",
        description: "Описание товара\nЧерный свитшот с желтыми кубиками",
        color: "Черный",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Sweater",
        brand: "Stussy"
    },
    {
        id: 433, // следующий номер после Moncler
        images: [
            "./assetsStussy/Свитер Stussy  Черный.jpeg",
            "./assetsStussy/Свитер Stussy  Черный 2Фотка.jpeg",
        ],
        title: "Stussy Свитер Черный ",
        description: "Описание товара\nЧерный свитер",
        color: "Черный",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Sweater",
        brand: "Stussy"
    },
    {
        id: 434, // следующий номер после Moncler
        images: [
            "./assetsStussy/Свитер Stussy  Черный и Розовый.jpeg",
        ],
        title: "Stussy Свитер Черный и Розовый",
        description: "Описание товара\nЧерный и Розовый свитер",
        color: "Черный и Розовый",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Sweater",
        brand: "Stussy"
    },
    {
        id: 435, // следующий номер после Moncler
        images: [
            "./assetsStussy/Свитер Stussy  Розовый.jpeg",
        ],
        title: "Stussy Свитер Розовый",
        description: "Описание товара\nРозовый свитер",
        color: "Розовый",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Sweater",
        brand: "Stussy"
    },
    {
        id: 436, // следующий номер после Moncler
        images: [
            "./assetsStussy/Куртка  Stussy  Черный.jpeg",
        ],
        title: "Stussy Куртка Черный",
        description: "Описание товара\nЧерная куртка",
        color: "Черный",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Jacket",
        brand: "Stussy"
    },
    {
        id: 437, // следующий номер после Moncler
        images: [
            "./assetsStussy/Куртка  Stussy  Черный Внутри Серый.jpeg",
        ],
        title: "Stussy Куртка Черный",
        description: "Описание товара\nЧерная куртка с серым внутри",
        color: "Черно-серый",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Jacket",
        brand: "Stussy"
    },
    {
        id: 438, // следующий номер после Moncler
        images: [
            "./assetsStussy/Куртка  Stussy  Черный Внутри Серый и Розовый.jpeg",
        ],
        title: "Stussy Куртка Черный Внутри Серый и Розовый",
        description: "Описание товара\nЧерная куртка с серым и розовым внутри",
        color: "Черный с серым и розовым",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Jacket",
        brand: "Stussy"
    },
    {
        id: 439, // следующий номер после Moncler
        images: [
            "./assetsStussy/Куртка  Stussy  Черный Внутри Розовый.jpeg",
        ],
        title: "Stussy Куртка Черный Внутри Розовый",
        description: "Описание товара\nЧерная куртка с розовым внутри",
        color: "Черный с розовым",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Jacket",
        brand: "Stussy"
    },
    {
        id: 440, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  Шапка Белая.jpeg",
        ],
        title: "Stussy Шапка Белая",
        description: "Описание товара\nБелая шапка",
        color: "Белый",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Hat",
        brand: "Stussy"
    },
    {
        id: 441, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  Шапка Бордовая.jpeg",
        ],
        title: "Stussy Шапка Бордовая",
        description: "Описание товара\nБордовая шапка",
        color: "Бордовый",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Hat",
        brand: "Stussy"
    },
     {
        id: 442, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  Шапка Серая.jpeg",
        ],
        title: "Stussy Шапка Серая",
        description: "Описание товара\nСерая шапка",
        color: "Серый",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Hat",
        brand: "Stussy"
    },
     {
        id: 443, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  Шапка Черная.jpeg",
        ],
        title: "Stussy Шапка Черная",
        description: "Описание товара\nЧерная шапка",
        color: "Черный",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Hat",
        brand: "Stussy"
    },
    {
        id: 444, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  Шапка Черная .jpeg",
        ],
        title: "Stussy Шапка Черная",
        description: "Описание товара\nЧерная шапка",
        color: "Черный",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Hat",
        brand: "Stussy"
    },
      {
        id: 445, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  Кепка Бежевый.jpeg",
        ],
        title: "Stussy Кепка Черная",
        description: "Описание товара\nЧерная кепка",
        color: "Бежевый",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Hat",
        brand: "Stussy"
    },
     {
        id: 446, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  Кепка Белая.jpeg",
        ],
        title: "Stussy Кепка Белая",
        description: "Описание товара\nБелая кепка",
        color: "Белый",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Hat",
        brand: "Stussy"
    },
     {
        id: 447, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  Кепка Зеленый.jpeg",
        ],
        title: "Stussy Кепка Зеленая",
        description: "Описание товара\nЗеленая кепка",
        color: "Зеленый",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Hat",
        brand: "Stussy"
    },
     {
        id: 448, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  Кепка Розовый.jpeg",
        ],
        title: "Stussy Кепка Розовая",
        description: "Описание товара\nРозовая кепка",
        color: "Розовый",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Hat",
        brand: "Stussy"
    },
     {
        id: 449, // следующий номер после Moncler
        images: [
            "./assetsStussy/Stussy  Кепка Черная.jpeg",
        ],
        title: "Stussy Кепка Черная",
        description: "Описание товара\nЧерная кепка",
        color: "Черный",
        sizes: "Размеры: M, L, XL, 2XL, 3XL",
        availableSizes: ["M", "L", "XL", "2XL", "3XL"],
        category: "Hat",
        brand: "Stussy"
    },


];

// ... (продолжение после массива products и перед функциями)

// Список файлов в папке assets (используется для автоматического сопоставления)
const ASSET_FILES = [
    "Nike tech fleece  Nocta  new season  Бежевый  М, L, XL, 2XL.jpeg",
    "Nike tech fleece  Nocta  new season  Голубой  М, L, XL, 2XL.jpeg",
    "Nike tech fleece  Nocta  new season  Красный  М, L, XL, 2XL.jpeg",
    "Nike tech fleece  Nocta  new season  Темно серый  М, L, XL, 2XL.jpeg",
    "Nike tech fleece  Nocta  new season  Темно синий  М, L, XL, 2XL.jpeg",
    "Nike tech fleece  Nocta  new season  Черно серый  М, L, XL, 2XL.jpeg",
    "Nike tech fleece  Nocta Black- черный  М, L, XL, 2XL.jpeg",
    "Nike tech fleece  Nocta Blue- голубой  М, L, XL, 2XL.jpeg",
    "Nike tech fleece  Nocta Orange- оранжевый  М, L, XL, 2XL.jpeg",
    "Nike tech fleece  Nocta Purple- фиолетовый  М, L, XL, 2XL.jpeg",
    "Nike tech fleece  Nocta Violet- темно фиолетовый  М, L, XL, 2XL.jpeg",
    "Nike tech fleece  Nocta Yellow- желтый  М, L, XL, 2XL.jpeg",
    "Nike tech fleece  Reflective   grey- серый  М, L, XL, 2XL.jpeg",
    "Nike tech fleece  Reflective  Black - черный  М, L, XL, 2XL.jpeg",
    "Nike tech fleece  Reflective  Blue - голубой  М, L, XL, 2XL.jpeg",
    "Nike tech fleece  Reflective  Brown- коричневый  М, L, XL, 2XL.jpeg",
    "Nike tech fleece  Reflective  White -белый  М, L, XL, 2XL.jpeg",
    "Nike tech fleece  Reflective  Черно -серый   М, L, XL, 2XL.jpeg",
    "Nike tech fleece  Suna world Center C Black- Черный М, L, XL, 2XL.jpeg",
    "Nike tech fleece  Suna world Center C Great-серый  М, L, XL, 2XL.jpeg",
    "Nike tech fleece  Suna world Center C White- Белый  М, L, XL, 2XL.jpeg",
    "Nike tech fleece  Suna world Center C Черно-серый  М, L, XL, 2XL.jpeg",
];

// Более точная автоматическая подстановка: для каждого файла выбираем лучший товар
function autoAssignLocalImages() {
    const normalize = (s) => (s ? s.toString().toLowerCase() : "");

    function groupToken(title) {
        const t = normalize(title);
        if (!t) return "";
        if (t.includes("reflective")) return "reflective";
        if (t.includes("suna")) return "suna";
        if (t.includes("nocta")) return "nocta";
        if (t.includes("new season")) return "new season";
        return "";
    }

    const candidates = products.filter((p) => !p.image || p.image.toString().trim() === "");
    const usedFiles = new Set();
    const assignments = [];

    ASSET_FILES.forEach((fname) => {
        const f = normalize(fname);
        let best = null;
        let bestScore = 0;

        candidates.forEach((p) => {
            if (p._assigned) return; // уже получили файл
            let score = 0;
            const g = groupToken(p.title);
            if (g && f.includes(g)) score += 2;

            const colorTokens = normalize(p.color)
                .replace(/[,()\-]/g, " ")
                .split(/\s+/)
                .filter(Boolean);
            if (colorTokens.some((ct) => f.includes(ct))) score += 1;

            // небольшая догадка по части названия (например "nocta" уже учтено)
            const titleWords = normalize(p.title).split(/\s+/).filter(Boolean);
            if (titleWords.some((w) => w.length > 3 && f.includes(w))) score += 0.5;

            if (score > bestScore) {
                bestScore = score;
                best = p;
            }
        });

        if (best && bestScore > 0 && !usedFiles.has(fname)) {
            // Храним путь в "сыром" виде, кодирование делаем только при назначении src
            best.image = "./assets/" + fname;
            best._assigned = true;
            usedFiles.add(fname);
            assignments.push({ file: fname, id: best.id, title: best.title, color: best.color });
        }
    });

    // Удаляем временные флаги
    products.forEach((p) => delete p._assigned);

    // Логируем результат сопоставления (можно посмотреть в консоли браузера)
    if (assignments.length) {
        console.log("Auto-assigned images:", assignments);
    } else {
        console.log("No local images matched to empty product slots.");
    }
}

autoAssignLocalImages();

// Добавляем товары бренда Polo на основе реальных файлов из папки assetspolo
(function addPoloProductsFromAssets() {
    // Список файлов из папки assetspolo (должен совпадать с реальными именами)
    const POLO_FILES = [
        "Polo Ralph Laurent  Cap Стандарт  Black White Horse.jpeg",
        "Polo Ralph Laurent  Cap Стандарт  Black.jpeg",
        "Polo Ralph Laurent  Cap Стандарт  Blue.jpeg",
        "Polo Ralph Laurent  Cap Стандарт  Brown.jpeg",
        "Polo Ralph Laurent  Cap Стандарт  Pink.jpeg",
        "Polo Ralph Laurent  Cap Стандарт  White.jpeg",
        "Polo Ralph Laurent  Cap Стандарт  Бордовый.jpeg",
        "Polo Ralph Laurent  Cardigan  Brown .jpeg",
        "Polo Ralph Laurent  Cardigan  Gray .jpeg",
        "Polo Ralph Laurent  Cardigan  White .jpeg",
        "Polo Ralph Laurent  Cardigan Blue- синий Red Horse.jpeg",
        "Polo Ralph Laurent  costume  Black.jpeg",
        "Polo Ralph Laurent  costume  White.jpeg",
        "Polo Ralph Laurent  costume Blue.jpeg",
        "Polo Ralph Laurent  costume red Black.jpeg",
        "Polo Ralph Laurent  costume red Blue.jpeg",
        "Polo Ralph Laurent  Jacket  Black .jpeg",
        "Polo Ralph Laurent  Jacket  Blue .jpeg",
        "Polo Ralph Laurent  Jacket  Brown.jpeg",
        "Polo Ralph Laurent  Longsleeve Black.jpeg",
        "Polo Ralph Laurent  Longsleeve Blue Red Horse.jpeg",
        "Polo Ralph Laurent  Longsleeve Gray.jpeg",
        "Polo Ralph Laurent  Longsleeve White.jpeg",
        "Polo Ralph Laurent  Sweater  Bear 🐻  Blue.jpeg",
        "Polo Ralph Laurent  Sweater  Bear 🐻  White.jpeg",
        "Polo Ralph Laurent  Sweater  Black.jpeg",
        "Polo Ralph Laurent  Sweater  Pink.jpeg",
        "Polo Ralph Laurent  Sweater  x USA 🇺🇸  Blue.jpeg",
        "Polo Ralph Laurent  Sweater  x USA 🇺🇸  White.jpeg",
        "Polo Ralph Laurent  Sweater Blue.jpeg",
        "Polo Ralph Laurent  Sweater Gray.jpeg",
        "Polo Ralph Laurent  Sweater White.jpeg",
        "Polo Ralph Laurent  T-shirt   Blue.jpeg",
        "Polo Ralph Laurent  T-shirt   Pink.jpeg",
        "Polo Ralph Laurent  T-shirt   White.jpeg",
        "Polo Ralph Laurent  T-shirt  Brown.jpeg",
        "Polo Ralph Laurent  T-shirt  Gray.jpeg",
        "Polo Ralph Laurent  T-shirt  Pink.jpeg",
        "Polo Ralph Laurent  T-shirt  red Black.jpeg",
        "Polo Ralph Laurent  T-shirt  Red.jpeg",
        "Polo Ralph Laurent  T-shirt  White .jpeg",
        "Polo Ralph Laurent  T-shirt  white Blue.jpeg",
        "Polo Ralph Laurent  T-shirt Black.jpeg",
        "Polo Ralph Laurent  Zip hoodie  Black.jpeg",
        "Polo Ralph Laurent  Zip hoodie  red Blue.jpeg",
        "Polo Ralph Laurent  Zip hoodie  White.jpeg",
        "Polo Ralph Laurent  Zip hoodie Blue.jpeg",
        "Polo Ralph Laurent  Zip hoodie Gray.jpeg",
        "Polo Ralph Laurent  Zip hoodie red Black.jpeg",
        "Polo Ralph Laurent  Полузамок  Black .jpeg",
        "Polo Ralph Laurent  Полузамок  BlackRed Horse.jpeg",
        "Polo Ralph Laurent  Полузамок  Blue  Red Horse.jpeg",
        "Polo Ralph Laurent  Полузамок  Blue.jpeg",
        "Polo Ralph Laurent  Полузамок  Gray.jpeg",
        "Polo Ralph Laurent T-shirt Beight.jpeg",
        "Polo Ralph Laurent T-shirt Black.jpeg",
        "Polo Ralph Laurent T-shirt Blue.jpeg",
        "Polo Ralph Laurent T-shirt Brown.jpeg",
        "Polo Ralph Laurent T-shirt Green.jpeg",
        "Polo Ralph Laurent T-shirt Grey.jpeg",
        "Polo Ralph Laurent T-shirt Navy-Blue.jpeg",
        "Polo Ralph Laurent T-shirt Pink.jpeg",
        "Polo Ralph Laurent T-shirt Red.jpeg",
        "Polo Ralph Laurent T-shirt White.jpeg",
        "PoloRalphLaurent T-shirt Blue.jpeg",
        "PoloRalphLaurentT-shirtGray.jpeg",
    ];

    if (!POLO_FILES.length) return;

    // Начинаем id сразу после максимального существующего
    let nextId = Math.max(0, ...products.map((p) => Number(p.id) || 0)) + 1;

    const normalize = (s) => (s ? s.toString().trim() : "");

    function parsePoloMeta(filename) {
        // Убираем расширение
        const withoutExt = filename.replace(/\.jpeg$/i, "");
        // Убираем префикс "Polo Ralph Laurent" или "PoloRalphLaurent"
        let rest = withoutExt
            .replace(/^Polo\s*Ralph\s*Laurent\s*/i, "")
            .replace(/^PoloRalphLaurent\s*/i, "");

        rest = normalize(rest);
        if (!rest) {
            return {
                category: "Clothes",
                color: "",
            };
        }

        const parts = rest.split(/\s+/).filter(Boolean);
        let color = "";
        let categoryRaw = "";

        if (parts.length === 1) {
            categoryRaw = parts[0];
        } else {
            color = parts[parts.length - 1];
            categoryRaw = parts.slice(0, parts.length - 1).join(" ");
        }

        // Для отображения в названии/описании меняем "футболка" на "рубашка"
        const displayCategoryRaw = categoryRaw.replace(/футболка/gi, "рубашка");

        let category = "Clothes";
        const catNorm = categoryRaw.toLowerCase();
        if (catNorm.includes("cap")) category = "Caps";
        else if (catNorm.includes("costume")) category = "Tracksuit";
        else if (catNorm.includes("jacket")) category = "Jacket";
        else if (catNorm.includes("cardigan")) category = "Cardigan";
        else if (catNorm.includes("sweater")) category = "Sweater";
        else if (catNorm.includes("longsleeve")) category = "Longsleeve";
        else if (catNorm.includes("полузамок")) category = "Half-zip";
        else if (catNorm.includes("zip") || catNorm.includes("hoodie")) category = "Zip hoodie";
        else if (catNorm.includes("t-shirt") || catNorm.includes("tshirt")) category = "T-shirt";

        const hasSizes = category !== "Caps";
        const sizesStr = hasSizes ? "Размеры: M, L, XL, 2XL, 3XL" : "";
        const available = hasSizes ? ["M", "L", "XL", "2XL", "3XL"] : [];

        return {
            category,
            color: color,
            sizesStr,
            available,
            titleSuffix: `${categoryRaw} ${color}`.trim(),
            descCategory: categoryRaw || category,
            descColor: color,
        };
    }

    POLO_FILES.forEach((fname) => {
        const meta = parsePoloMeta(fname);
        // Храним не кодированный путь, encodeURI применяем уже при установке src
        const imagePath = "./assetspolo/" + fname;

        const title =
            meta.titleSuffix && meta.titleSuffix.length > 0
                ? `Polo Ralph Laurent ${meta.titleSuffix}`
                : "Polo Ralph Laurent";

        const description =
            (meta.descCategory || meta.category) +
            (meta.descColor ? `\n${meta.descColor}` : "");

        products.push({
            id: nextId++,
            image: imagePath,
            title: title,
            description: description,
            color: meta.color,
            sizes: meta.sizesStr,
            availableSizes: meta.available,
            category: meta.category,
            brand: "Polo",
        });
    });
})();

// Добавляем товары бренда Ami Paris из папки assetsAmiParis
(function addAmiParisProductsFromAssets() {
    const AMI_FILES = [
        "беж футболка .jpeg",
        "Белая футболка.jpeg",
        "зел футболка.jpeg",
        "синий футболка.jpeg",
        "Черная футболка.jpeg",
        "бежевый зип худи.jpeg",
        "бежевый кардиган.jpeg",
        "белый зип худи.jpeg",
        "белый кардиган с большим сердцем.jpeg",
        "белый кардиган.jpeg",
        "белый свитер с большим сердцем.jpeg",
        "голубой зип худи.jpeg",
        "голубой кардиган с большим сердцем.jpeg",
        "голубой свитер с большим сердцем.jpeg",
        "зеленый кардиган с большим сердцем.jpeg",
        "зеленый свитер с большим сердцем.jpeg",
        "красный кардиган с большим сердцем .jpeg",
        "розовый зип худи.jpeg",
        "розовый кардиган с большим сердцем.jpeg",
        "розовый свитер с большим сердцем.jpeg",
        "рубашка беж.jpeg",
        "рубашка белый с красным сердцем.jpeg",
        "рубашка белый.jpeg",
        "рубашка зел.jpeg",
        "рубашка синий.jpeg",
        "рубашка черный.jpeg",
        "рубашкака белый с серым сердцем.jpeg",
        "Свитер красный.jpeg",
        "серый зип худи.jpeg",
        "серый кардиган с большим и красным сердцем.jpeg",
        "серый кардиган с большим сердцем.jpeg",
        "серый кардиган.jpeg",
        "серый свитер .jpeg",
        "серый свитер с большим и черным сердцем.jpeg",
        "серый свитер с большим сердцем.jpeg",
        "серый футболка.jpeg",
        "синий зип худи.jpeg",
        "синий кардиган с большим белым сердцем.jpeg",
        "синий кардиган с большим сердцем.jpeg",
        "синий кардиган.jpeg",
        "синий свитер с большим сердцем.jpeg",
        "черный кардиган ч большим серлцем.jpeg",
        "черный кардиган.jpeg",
        "Черный свитер с большим сердцем.jpeg",
        "Черный свитер.jpeg",
        "черынй зип худи.jpeg",
        // Новые товары Ami Paris с правильными названиями
        "Ami Paris  Cardigan  S, M, L, XL White Golden.jpeg",
        "Ami Paris  Cardigan  S, M, L, XL White.jpeg",
        "Ami Paris  checkered shirt S, M, L, XL beige.jpeg",
        "Ami Paris  checkered shirt S, M, L, XL Blue.jpeg",
        "Ami Paris  checkered shirt S, M, L, XL Pink.jpeg",
        "Ami Paris  shirt S, M, L, XL Blue Red.jpeg",
        "Ami Paris  shirt S, M, L, XL Blue.jpeg",
        "Ami Paris  shirt S, M, L, XL BlueRed.jpeg",
        "Ami Paris  shirt S, M, L, XL Brown.jpeg",
        "Ami Paris  shirt S, M, L, XL Green.jpeg",
        "Ami Paris  shirt S, M, L, XL Pink .jpeg",
        "Ami Paris  shirt S, M, L, XL White.jpeg",
        "Ami Paris  shirt S, M, L, XL Yellow.jpeg",
        "Ami Paris  striped sweater S, M, L, XL White- black.jpeg",
        "Ami Paris  striped sweater S, M, L, XL White- blue.jpeg",
        "Ami Paris  Sweater  S, M, L, XL White Golden.jpeg",
        "Ami Paris  Sweater  S, M, L, XL White.jpeg",
    ];

    if (!AMI_FILES.length) return;

    let nextId = Math.max(0, ...products.map((p) => Number(p.id) || 0)) + 1;

    const normalize = (s) => (s ? s.toString().trim() : "");

    function parseAmiMeta(filename) {
        const withoutExt = filename.replace(/\.jpe?g$/i, "");
        let rest = normalize(withoutExt);

        // Убираем возможный префикс "Ami Paris"
        rest = rest.replace(/^Ami\s*Paris\s*/i, "").trim();

        // Убираем размеры "S, M, L, XL" если они есть
        rest = rest.replace(/\s*S\s*,\s*M\s*,\s*L\s*,\s*XL\s*/i, " ").trim();

        const parts = rest.split(/\s+/).filter(Boolean);
        let color = "";
        let categoryRaw = "";

        if (parts.length === 1) {
            categoryRaw = parts[0];
        } else {
            // Берем последнее слово как цвет
            color = parts[parts.length - 1];
            // Все остальное - категория
            categoryRaw = parts.slice(0, parts.length - 1).join(" ");
        }

        let category = "Clothes";
        const catNorm = categoryRaw.toLowerCase();
        if (catNorm.includes("hoodie") || catNorm.includes("худи")) category = "Hoodie";
        else if (catNorm.includes("cardigan") || catNorm.includes("кардиган")) category = "Cardigan";
        else if (catNorm.includes("sweater") || catNorm.includes("свитер")) category = "Sweater";
        else if (catNorm.includes("зип")) category = "Zip hoodie";
        else if (catNorm.includes("рубашка") || catNorm.includes("рубашкака")) category = "Shirt";
        else if (catNorm.includes("checkered shirt")) category = "Shirt";
        else if (catNorm.includes("striped sweater")) category = "Sweater";
        else if (catNorm.includes("t-shirt") || catNorm.includes("tshirt") || catNorm.includes("tee") || catNorm.includes("футболка")) category = "T-shirt";
        else if (catNorm.includes("shirt")) category = "Shirt";

        const hasSizes = true;
        const sizesStr = "Размеры: S, M, L, XL";
        const available = ["S", "M", "L", "XL"];

        return {
            category,
            color,
            sizesStr,
            available,
            titleSuffix: `${categoryRaw} ${color}`.trim(),
            descCategory: categoryRaw || category,
            descColor: color,
        };
    }

    AMI_FILES.forEach((fname) => {
        const meta = parseAmiMeta(fname);
        const imagePath = "./assetsAmiParis/" + fname;

        const title =
            meta.titleSuffix && meta.titleSuffix.length > 0
                ? `Ami Paris ${meta.titleSuffix}`
                : "Ami Paris";

        const description =
            (meta.descCategory || meta.category) +
            (meta.descColor ? `\n${meta.descColor}` : "");

        products.push({
            id: nextId++,
            image: imagePath,
            title,
            description,
            color: meta.color,
            sizes: meta.sizesStr,
            availableSizes: meta.available,
            category: meta.category,
            brand: "Ami Paris",
        });
    });
})();

// ... (продолжение остального кода - функции initFilters, filterProducts и т.д.)
// Группы фильтров цветов (только те, которые нужны)
const COLOR_GROUPS = [
    "Белый",
    "Синий-голубой",
    "Серый",
    "Черный",
    "Зеленый",
    "Красный-Бордовый",
    "Оранжевый",
];

// Порядок и название брендов, которые отображаем первыми
const BRANDS = ["Nike", "Polo", "Ami Paris", "Burberry", "Moncler", "Stussy"];

// Порядок категорий для сортировки (чтобы похожие вещи шли рядом)
const CATEGORY_ORDER = [
    "Только вверх",
    "Tracksuit",
    "Zip hoodie",
    "Hoodie",
    "Sweater",
    "Half-zip",
    "Cardigan",
    "Longsleeve",
    "T-shirt",
    "Shirt",
    "Jacket",
    "Pants",
    "Shorts",
    "Bags",
    "Accessories",
    "Clothes",
    "Scarf",
    "Belt",
    "Hat",
];

// Глобальные переменные для управления галереей фото
window.currentProductPhotos = null;

// Возвращает бренд товара (по умолчанию Nike для существующих записей)
function brandOf(p) {
    return p && p.brand ? p.brand : "Nike";
}

// Функция, которая нормализует название цвета в одну из групп
function colorGroup(color) {
    if (!color) return null;
    const s = color.toString().toLowerCase();
    if (/(white|бел)/i.test(s)) return "Белый";
    if (/(blue|голуб|син|бирюз|cyan)/i.test(s)) return "Синий-голубой";
    if (/(grey|gray|сер)/i.test(s)) return "Серый";
    if (/(black|чер)/i.test(s)) return "Черный";
    if (/(green|зел)/i.test(s)) return "Зеленый";
    if (/(red|борд|крас)/i.test(s)) return "Красный-Бордовый";
    if (/(orange|оранж)/i.test(s)) return "Оранжевый";
    return null;
}

// Получение уникальных групп цветов, но только из списка COLOR_GROUPS и в нужном порядке
function getUniqueColors() {
    const present = new Set();
    products.forEach((p) => {
        if (activeFilters.brand && brandOf(p) !== activeFilters.brand) return;
        const g = colorGroup(p.color);
        if (g) present.add(g);
    });
    return COLOR_GROUPS.filter((g) => present.has(g));
}

// Получение уникальных размеров
function getUniqueSizes() {
    const allSizes = products
        .filter((p) => !activeFilters.brand || brandOf(p) === activeFilters.brand)
        .flatMap((p) => p.availableSizes);
    const uniqueSizes = [...new Set(allSizes)];
    // Оставим простую сортировку; при желании можно задать порядок вручную
    return uniqueSizes.sort();
}

// Получаем уникальные категории (только непустые)
function getUniqueCategories() {
    const cats = products
        .filter((p) => !activeFilters.brand || brandOf(p) === activeFilters.brand)
        .map((p) => p.category)
        .filter(Boolean);
    return [...new Set(cats)];
}

// Функция для обработки ошибок загрузки изображений
function handleImageError(img) {
    // Заменяем изображение на заглушку
    img.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><rect width="100%" height="100%" fill="%23f0f0f0"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="14" fill="%23666">Нет фото</text></svg>';
    img.alt = 'Изображение не загружено';
    console.warn('Image failed to load:', img.src);
}

// Инициализация фильтров
function initFilters() {
    const brandFilters = document.getElementById("brandFilters");
    const colorFilters = document.getElementById("colorFilters");
    const sizeFilters = document.getElementById("sizeFilters");
    const categoryFilters = document.getElementById("categoryFilters");

    function createColorButtons() {
        colorFilters.innerHTML = "";
        const colors = getUniqueColors();
        colors.forEach((color) => {
            const btn = document.createElement("button");
            btn.className = "filter-btn";
            btn.textContent = color;
            btn.addEventListener("click", () => {
                colorFilters.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
                if (activeFilters.color === color) {
                    activeFilters.color = null;
                } else {
                    btn.classList.add("active");
                    activeFilters.color = color;
                }
                filterProducts();
            });
            colorFilters.appendChild(btn);
        });
    }

    function createSizeButtons() {
        sizeFilters.innerHTML = "";
        const sizes = getUniqueSizes();
        sizes.forEach((size) => {
            const btn = document.createElement("button");
            btn.className = "filter-btn";
            btn.textContent = size;
            btn.addEventListener("click", () => {
                sizeFilters.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
                if (activeFilters.size === size) {
                    activeFilters.size = null;
                } else {
                    btn.classList.add("active");
                    activeFilters.size = size;
                }
                filterProducts();
            });
            sizeFilters.appendChild(btn);
        });
    }

    function createCategoryButtons() {
        categoryFilters.innerHTML = "";
        const categories = getUniqueCategories();
        categories.forEach((cat) => {
            const btn = document.createElement("button");
            btn.className = "filter-btn";
            btn.textContent = cat;
            btn.addEventListener("click", () => {
                categoryFilters.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
                if (activeFilters.category === cat) {
                    activeFilters.category = null;
                } else {
                    btn.classList.add("active");
                    activeFilters.category = cat;
                }
                filterProducts();
            });
            categoryFilters.appendChild(btn);
        });
    }

    // Фильтры по бренду
    brandFilters.innerHTML = "";
    // Показываем все бренды из BRANDS в заданном порядке
    const availBrands = BRANDS;
    availBrands.forEach((b) => {
        const btn = document.createElement("button");
        btn.className = "filter-btn";
        btn.textContent = b;
        btn.addEventListener("click", () => {
            brandFilters.querySelectorAll(".filter-btn").forEach((bb) => bb.classList.remove("active"));
            if (activeFilters.brand === b) {
                activeFilters.brand = null;
            } else {
                btn.classList.add("active");
                activeFilters.brand = b;
            }
            // Сброс подфильтров при смене бренда (по желанию можно оставить выбранные)
            activeFilters.color = null;
            activeFilters.size = null;
            activeFilters.category = null;
            // Перерисовать группы фильтров, опираясь на выбранный бренд
            createColorButtons();
            createSizeButtons();
            createCategoryButtons();
            filterProducts();
        });
        brandFilters.appendChild(btn);
    });

    // Подфильтры будут создаваться при выборе бренда (см. обработчик клика выше)
}

// Фильтрация товаров
function filterProducts() {
    const catalog = document.getElementById("catalog");
    catalog.innerHTML = "";

    // Если бренд не выбран — не показываем товары и просим выбрать бренд
    if (!activeFilters.brand) {
        const emptyMessage = document.createElement("div");
        emptyMessage.className = "empty-message";
        emptyMessage.textContent = "Пожалуйста, выберите бренд";
        emptyMessage.style.textAlign = "center";
        emptyMessage.style.padding = "40px";
        emptyMessage.style.color = "#666666";
        emptyMessage.style.fontSize = "18px";
        catalog.appendChild(emptyMessage);
        return;
    }

    let filteredProducts = products;

    // Фильтр по бренду (показываем только товары выбранного бренда)
    if (activeFilters.brand) {
        filteredProducts = filteredProducts.filter((p) => brandOf(p) === activeFilters.brand);
    }

    // Фильтр по цвету (используем группы)
    if (activeFilters.color) {
        filteredProducts = filteredProducts.filter((p) => {
            return colorGroup(p.color) === activeFilters.color;
        });
    }

    // Фильтр по категории
    if (activeFilters.category) {
        filteredProducts = filteredProducts.filter((p) => p.category === activeFilters.category);
    }

    // Фильтр по размеру
    if (activeFilters.size) {
        filteredProducts = filteredProducts.filter((p) =>
            p.availableSizes.includes(activeFilters.size)
        );
    }

    // Сортировка: сначала по категории (по заданному порядку), внутри — по названию
    filteredProducts.sort((a, b) => {
        const ca = a.category || "Clothes";
        const cb = b.category || "Clothes";
        const ia = CATEGORY_ORDER.indexOf(ca);
        const ib = CATEGORY_ORDER.indexOf(cb);
        const sa = ia === -1 ? CATEGORY_ORDER.length : ia;
        const sb = ib === -1 ? CATEGORY_ORDER.length : ib;
        if (sa !== sb) return sa - sb;
        return (a.title || "").localeCompare(b.title || "", "ru");
    });

    // Отображаем отфильтрованные товары
    filteredProducts.forEach((product) => {
        const card = createProductCard(product);
        catalog.appendChild(card);
    });

    // Если нет товаров, показываем сообщение
    if (filteredProducts.length === 0) {
        const emptyMessage = document.createElement("div");
        emptyMessage.className = "empty-message";
        emptyMessage.textContent = "Товары не найдены";
        emptyMessage.style.textAlign = "center";
        emptyMessage.style.padding = "40px";
        emptyMessage.style.color = "#666666";
        emptyMessage.style.fontSize = "18px";
        catalog.appendChild(emptyMessage);
    }
}

// Инициализация каталога
function initCatalog() {
    filterProducts();
}

// Создание карточки товара
function createProductCard(product) {
    const card = document.createElement("div");
    card.className = "product-card";
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Открыть ${product.title}`);

    const imageContainer = document.createElement("div");
    imageContainer.className = "product-image-container";

    const image = document.createElement("img");

    // ИСПРАВЛЕНИЕ: проверяем, есть ли массив images
    if (product.images && Array.isArray(product.images) && product.images.length > 0) {
        // Используем первую фотку из массива для превью
        image.src = product.images[0] ? encodeURI(product.images[0]) : "";
    } else {
        // Используем обычное одиночное изображение
        image.src = product.image ? encodeURI(product.image) : "";
    }

    image.alt = product.title;
    image.className = "product-image";
    image.loading = "lazy";
    image.decoding = "async";
    image.addEventListener("error", () => handleImageError(image));

    imageContainer.appendChild(image);

    // Добавляем индикатор нескольких фото (если есть больше одной)
    if (product.images && Array.isArray(product.images) && product.images.length > 1) {
        const multiPhotoBadge = document.createElement("div");
        multiPhotoBadge.className = "multi-photo-badge";
        multiPhotoBadge.textContent = `${product.images.length} фото`;
        imageContainer.appendChild(multiPhotoBadge);
    }

    const info = document.createElement("div");
    info.className = "product-info";

    const title = document.createElement("h3");
    title.className = "product-title";
    title.textContent = product.title;

    const description = document.createElement("p");
    description.className = "product-description";
    description.textContent = product.description.split("\n")[0];

    const sizes = document.createElement("p");
    sizes.className = "product-sizes";
    sizes.textContent = product.sizes;

    info.appendChild(title);
    info.appendChild(description);
    info.appendChild(sizes);

    card.appendChild(imageContainer);
    card.appendChild(info);

    // Обработчик клика — передаём изображение карточки, чтобы в модальном не менять размер
    card.addEventListener("click", (e) => openModal(product, image));
    card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openModal(product, image);
        }
    });

    return card;
}

// Парсинг размеров из строки
function parseSizes(sizesString) {
    const match = sizesString.match(/Размеры:\s*(.+)/);
    if (match) {
        return match[1].split(",").map((s) => s.trim());
    }
    return [];
}

// Открытие модального окна
function openModal(product, sourceImageEl) {
    const modal = document.getElementById("modal");
    const modalImage = document.getElementById("modalImage");
    const modalTitle = document.getElementById("modalTitle");
    const modalDescription = document.getElementById("modalDescription");
    const sizeButtons = document.getElementById("sizeButtons");
    const selectBtn = document.getElementById("selectBtn");

    // ДОБАВЛЯЕМ ЭЛЕМЕНТЫ ДЛЯ ГАЛЕРЕИ
    const modalPrevBtn = document.getElementById("modalPrevBtn");
    const modalNextBtn = document.getElementById("modalNextBtn");
    const modalPhotoCounter = document.getElementById("modalPhotoCounter");

    // Сохраняем текущий товар и сбрасываем выбранный размер
    currentModalProduct = product;
    selectedSize = null;

    // ИСПРАВЛЕНИЕ: определяем массив фото для товара
    const photoArray = (product.images && Array.isArray(product.images) && product.images.length > 0)
        ? product.images
        : (product.image ? [product.image] : []);

    let currentPhotoIndex = 0;

    // Сохраняем данные фото для навигации в глобальной переменной
    window.currentProductPhotos = {
        array: photoArray,
        index: currentPhotoIndex,
        updateCounter: function () {
            if (modalPhotoCounter && this.array.length > 1) {
                modalPhotoCounter.textContent = `${this.index + 1} / ${this.array.length}`;
            }
        }
    };

    // Устанавливаем первое фото
    if (photoArray.length > 0) {
        modalImage.src = encodeURI(photoArray[currentPhotoIndex]);
    } else {
        modalImage.src = "";
    }

    modalImage.alt = product.title;
    modalImage.loading = "lazy";
    modalImage.decoding = "async";
    modalImage.addEventListener("error", () => handleImageError(modalImage));

    // Управление кнопками навигации
    if (modalPrevBtn && modalNextBtn && modalPhotoCounter) {
        if (photoArray.length > 1) {
            modalPrevBtn.style.display = "flex";
            modalNextBtn.style.display = "flex";
            modalPhotoCounter.style.display = "block";
            modalPhotoCounter.textContent = `${currentPhotoIndex + 1} / ${photoArray.length}`;

            // УДАЛЯЕМ старые обработчики и добавляем новые
            modalPrevBtn.onclick = null;
            modalNextBtn.onclick = null;

            // Правильно привязываем обработчики
            modalPrevBtn.addEventListener('click', navigateToPrevPhoto);
            modalNextBtn.addEventListener('click', navigateToNextPhoto);
        } else {
            modalPrevBtn.style.display = "none";
            modalNextBtn.style.display = "none";
            modalPhotoCounter.style.display = "none";
        }
    }

    // Если экран мобильный — включаем полноэкранный режим для модального изображения
    const isMobile = window.innerWidth <= 767;
    const modalEl = document.getElementById('modal');
    if (isMobile) {
        modalEl.classList.add('fullscreen-image');
        modalImage.style.width = '';
        modalImage.style.height = '';
        modalImage.style.maxWidth = '';
        modalImage.style.objectFit = 'cover';
    } else {
        modalEl.classList.remove('fullscreen-image');
        if (sourceImageEl && sourceImageEl instanceof Element) {
            try {
                const w = sourceImageEl.clientWidth;
                const h = sourceImageEl.clientHeight;
                modalImage.style.width = w + "px";
                modalImage.style.height = h + "px";
                modalImage.style.objectFit = "cover";
                modalImage.style.maxWidth = "100%";
            } catch (e) { }
        } else {
            modalImage.style.width = "";
            modalImage.style.height = "";
            modalImage.style.objectFit = "cover";
            modalImage.style.maxWidth = "";
        }
    }

    modalTitle.textContent = product.title;
    modalDescription.textContent = product.description;

    // Создаем кнопки размеров
    const sizes = parseSizes(product.sizes);
    sizeButtons.innerHTML = "";

    // Если у товара нет размеров — скрываем блок выбора размеров и активируем кнопку выбора
    const sizeSelectionContainer = document.querySelector('.size-selection');
    if (sizes.length === 0) {
        if (sizeSelectionContainer) sizeSelectionContainer.style.display = 'none';
        selectBtn.disabled = false;
    } else {
        if (sizeSelectionContainer) sizeSelectionContainer.style.display = '';
    }

    sizes.forEach((size) => {
        const btn = document.createElement("button");
        btn.className = "size-btn";
        btn.textContent = size;
        btn.addEventListener("click", () => {
            sizeButtons.querySelectorAll(".size-btn").forEach((b) => {
                b.classList.remove("selected");
            });
            btn.classList.add("selected");
            selectedSize = size;
            selectBtn.disabled = false;
        });
        sizeButtons.appendChild(btn);
    });

    if (sizes.length > 0) {
        selectBtn.disabled = true;
    } else {
        selectBtn.disabled = false;
    }
    selectBtn.textContent = "Выбрать эту модель";
    selectBtn.classList.remove("selected");

    modal.classList.add("active");
    document.body.style.overflow = "hidden";

    // Фокус на кнопке закрытия для доступности
    setTimeout(() => {
        document.getElementById("modalClose").focus();
    }, 100);
}

// ФУНКЦИИ ДЛЯ НАВИГАЦИИ ПО ФОТО
function navigateToPrevPhoto() {
    if (!window.currentProductPhotos || window.currentProductPhotos.array.length <= 1) return;

    const modalImage = document.getElementById("modalImage");
    const modalPhotoCounter = document.getElementById("modalPhotoCounter");

    if (window.currentProductPhotos.index > 0) {
        window.currentProductPhotos.index--;
        modalImage.src = encodeURI(window.currentProductPhotos.array[window.currentProductPhotos.index]);

        if (modalPhotoCounter) {
            modalPhotoCounter.textContent = `${window.currentProductPhotos.index + 1} / ${window.currentProductPhotos.array.length}`;
        }
    }
}

function navigateToNextPhoto() {
    if (!window.currentProductPhotos || window.currentProductPhotos.array.length <= 1) return;

    const modalImage = document.getElementById("modalImage");
    const modalPhotoCounter = document.getElementById("modalPhotoCounter");

    if (window.currentProductPhotos.index < window.currentProductPhotos.array.length - 1) {
        window.currentProductPhotos.index++;
        modalImage.src = encodeURI(window.currentProductPhotos.array[window.currentProductPhotos.index]);

        if (modalPhotoCounter) {
            modalPhotoCounter.textContent = `${window.currentProductPhotos.index + 1} / ${window.currentProductPhotos.array.length}`;
        }
    }
}

// Закрытие модального окна
function closeModal() {
    const modal = document.getElementById("modal");
    modal.classList.remove("active");
    document.body.style.overflow = "";
}

// Выбор товара
function selectProduct(product, size) {
    // Если у товара есть опции размеров, то размер обязателен
    const hasSizes = Array.isArray(product.availableSizes) && product.availableSizes.length > 0;
    if (hasSizes && !size) {
        alert("Пожалуйста, выберите размер");
        return;
    }

    // Добавляем товар в корзину
    const cartItem = {
        id: product.id,
        title: product.title,
        description: product.description,
        image: product.images ? product.images[0] : product.image,
        size: size || '',
    };

    cart.push(cartItem);

    const selectBtn = document.getElementById("selectBtn");
    selectBtn.textContent = "✓ Выбрано";
    selectBtn.classList.add("selected");

    // Обновляем корзину и кнопки
    updateCart();

    // Закрываем модальное окно через небольшую задержку
    setTimeout(() => {
        closeModal();
    }, 500);
}

// Обновление корзины
function updateCart() {
    const fixedCart = document.getElementById("fixedCart");
    const fixedCartCount = document.getElementById("fixedCartCount");
    const orderBtn = document.getElementById("orderBtn");

    if (cart.length > 0) {
        fixedCart.style.display = "block";
        fixedCartCount.textContent = cart.length;
        orderBtn.style.display = "inline-block";
    } else {
        fixedCart.style.display = "none";
        orderBtn.style.display = "none";
    }
}

// Открытие модального окна заказа
function openOrderModal() {
    if (cart.length === 0) {
        alert("Корзина пуста");
        return;
    }

    const orderModal = document.getElementById("orderModal");
    const orderItem = document.getElementById("orderItem");

    // Показываем все товары в корзине
    orderItem.innerHTML = cart
        .map(
            (item, index) => `
        <div class="order-item-content">
            <div class="order-item-title">${item.title}</div>
            <div class="order-item-details">${item.description}</div>
            <div class="order-item-size">${item.size ? `Размер: ${item.size}` : ''}</div>
        </div>
    `
        )
        .join('<div class="order-item-divider"></div>');

    orderModal.classList.add("active");
    document.body.style.overflow = "hidden";
}

// Закрытие модального окна заказа
function closeOrderModal() {
    const orderModal = document.getElementById("orderModal");
    orderModal.classList.remove("active");
    document.body.style.overflow = "";
}

// Открытие WhatsApp с данными заказа
function submitOrder() {
    // Формируем сообщение
    let message = "Здравствуйте! Хочу заказать:\n\n";

    cart.forEach((item, index) => {
        message += `${item.title}\n${item.description}\n${item.size ? `Размер: ${item.size}` : ''}`;
        if (index < cart.length - 1) {
            message += "\n\n";
        }
    });

    // Добавляем запрос наличия в конце
    message += "\n\nесть в наличии ?";

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    window.open(whatsappUrl, "_blank");

    // Очищаем корзину после отправки
    cart = [];
    updateCart();
    closeOrderModal();
}

// Инициализация обработчиков
function initModalHandlers() {
    const modal = document.getElementById("modal");
    const modalClose = document.getElementById("modalClose");
    const modalOverlay = document.getElementById("modalOverlay");
    const selectBtn = document.getElementById("selectBtn");
    const orderBtn = document.getElementById("orderBtn");

    // Модальное окно товара
    modalClose.addEventListener("click", closeModal);
    modalOverlay.addEventListener("click", closeModal);

    // Обработка клавиатуры
    document.addEventListener("keydown", (e) => {
        const modalActive = document.getElementById("modal").classList.contains("active");
        const orderModalActive = document.getElementById("orderModal").classList.contains("active");

        if (e.key === "Escape") {
            if (modalActive) {
                closeModal();
            }
            if (orderModalActive) {
                closeOrderModal();
            }
        }

        // Навигация по фото стрелками клавиатуры
        if (modalActive) {
            if (e.key === "ArrowLeft") {
                navigateToPrevPhoto();
            }
            if (e.key === "ArrowRight") {
                navigateToNextPhoto();
            }
        }
    });

    modal.querySelector(".modal-content").addEventListener("click", (e) => {
        e.stopPropagation();
    });

    // Обработчик кнопки выбора
    selectBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (!currentModalProduct) return;
        const hasSizes = Array.isArray(currentModalProduct.availableSizes) && currentModalProduct.availableSizes.length > 0;
        if (hasSizes) {
            if (selectedSize) selectProduct(currentModalProduct, selectedSize);
            else alert('Пожалуйста, выберите размер');
        } else {
            // Товар без размеров — добавляем без размера
            selectProduct(currentModalProduct, '');
        }
    });

    // Обработчик кнопки заказать
    orderBtn.addEventListener("click", openOrderModal);

    // Обработчик фиксированной корзины
    document
        .getElementById("fixedCartBtn")
        .addEventListener("click", openOrderModal);

    // Модальное окно заказа
    const orderModal = document.getElementById("orderModal");
    const orderModalClose = document.getElementById("orderModalClose");
    const orderModalOverlay = document.getElementById("orderModalOverlay");
    const submitOrderBtn = document.getElementById("submitOrderBtn");

    orderModalClose.addEventListener("click", closeOrderModal);
    orderModalOverlay.addEventListener("click", closeOrderModal);

    orderModal
        .querySelector(".modal-content")
        .addEventListener("click", (e) => {
            e.stopPropagation();
        });

    // Обработчик отправки заказа
    submitOrderBtn.addEventListener("click", submitOrder);
}

// Инициализация при загрузке страницы
document.addEventListener("DOMContentLoaded", () => {
    initFilters();
    initCatalog();
    initModalHandlers();

    // Обработка ошибок загрузки изображений (после фильтрации)
    setTimeout(() => {
        document.querySelectorAll(".product-image").forEach((img) => {
            img.addEventListener("error", () => handleImageError(img));
        });
    }, 100);

    // Добавь этот код в твой JS файл (после всех функций)

    // Закрытие модального свайпом вниз (для мобильных)
    let touchStartY = 0;
    let touchEndY = 0;

    document.addEventListener('touchstart', function (e) {
        if (e.target.closest('.modal-content')) {
            touchStartY = e.changedTouches[0].screenY;
        }
    }, { passive: true });

    document.addEventListener('touchend', function (e) {
        if (e.target.closest('.modal-content')) {
            touchEndY = e.changedTouches[0].screenY;
            const swipeDistance = touchEndY - touchStartY;

            // Если свайп вниз больше 100px
            if (swipeDistance > 100) {
                const modal = document.getElementById('modal');
                if (modal.classList.contains('active')) {
                    closeModal();
                }
            }
        }
    }, { passive: true });
});