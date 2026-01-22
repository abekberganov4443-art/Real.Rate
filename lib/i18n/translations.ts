export type Language = 'en' | 'ru' | 'uz'

export const translations = {
  en: {
    // Auth
    login: 'Login',
    register: 'Register',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    createAccount: 'Create Account',
    welcomeBack: 'Welcome Back',
    createYourAccount: 'Create Your Account',
    enterCredentials: 'Enter your credentials to continue',
    joinCommunity: 'Join our community of reviewers',
    
    // Navigation
    search: 'Search places...',
    dashboard: 'Dashboard',
    profile: 'Profile',
    settings: 'Settings',
    logout: 'Logout',
    
    // Filters
    filters: 'Filters',
    serviceType: 'Service Type',
    fuelStation: 'Fuel Station',
    evCharging: 'EV Charging',
    constructionShop: 'Construction Shop',
    cafeRestaurant: 'Cafe / Restaurant',
    distance: 'Distance',
    sortBy: 'Sort By',
    nearest: 'Nearest',
    highestRating: 'Highest Rating',
    mostReviews: 'Most Reviews',
    applyFilters: 'Apply Filters',
    clearFilters: 'Clear Filters',
    
    // Map & Places
    yourLocation: 'Your Location',
    getDirections: 'Get Directions',
    reviews: 'Reviews',
    noReviews: 'No reviews yet',
    beFirstReview: 'Be the first to review!',
    
    // Reviews
    writeReview: 'Write a Review',
    yourRating: 'Your Rating',
    yourReview: 'Your Review',
    submitReview: 'Submit Review',
    reviewPlaceholder: 'Share your experience...',
    
    // Common
    km: 'km',
    open: 'Open',
    closed: 'Closed',
    viewDetails: 'View Details',
    close: 'Close',
    loading: 'Loading...',
    loadingMap: 'Loading map...',
    results: 'results',
    map: 'Map',
    list: 'List',
    dataSource: 'Data Source',
    mockData: 'Demo Data',
    noPlacesFound: 'No places found',
    noPlacesFoundDescription: 'Try adjusting your filters or search in a different area.',
    errorOccurred: 'Something went wrong',
    tryAgain: 'Try Again',
    viewOnMap: 'View on Map',
    
    // Place Types for legend
    fuel_station: 'Fuel Station',
    ev_charging: 'EV Charging',
    construction_shop: 'Shop',
    cafe_restaurant: 'Cafe',
    
    // Theme
    lightMode: 'Light Mode',
    darkMode: 'Dark Mode',
    systemMode: 'System',
  },
  ru: {
    // Auth
    login: 'Вход',
    register: 'Регистрация',
    email: 'Эл. почта',
    password: 'Пароль',
    confirmPassword: 'Подтвердите пароль',
    createAccount: 'Создать аккаунт',
    welcomeBack: 'С возвращением',
    createYourAccount: 'Создайте аккаунт',
    enterCredentials: 'Введите данные для входа',
    joinCommunity: 'Присоединяйтесь к сообществу',
    
    // Navigation
    search: 'Поиск мест...',
    dashboard: 'Панель',
    profile: 'Профиль',
    settings: 'Настройки',
    logout: 'Выход',
    
    // Filters
    filters: 'Фильтры',
    serviceType: 'Тип услуги',
    fuelStation: 'АЗС',
    evCharging: 'Зарядка EV',
    constructionShop: 'Строительный магазин',
    cafeRestaurant: 'Кафе / Ресторан',
    distance: 'Расстояние',
    sortBy: 'Сортировка',
    nearest: 'Ближайшие',
    highestRating: 'По рейтингу',
    mostReviews: 'По отзывам',
    applyFilters: 'Применить',
    clearFilters: 'Сбросить',
    
    // Map & Places
    yourLocation: 'Ваше местоположение',
    getDirections: 'Маршрут',
    reviews: 'Отзывы',
    noReviews: 'Отзывов пока нет',
    beFirstReview: 'Будьте первым!',
    
    // Reviews
    writeReview: 'Написать отзыв',
    yourRating: 'Ваша оценка',
    yourReview: 'Ваш отзыв',
    submitReview: 'Отправить',
    reviewPlaceholder: 'Поделитесь впечатлениями...',
    
    // Common
    km: 'км',
    open: 'Открыто',
    closed: 'Закрыто',
    viewDetails: 'Подробнее',
    close: 'Закрыть',
    loading: 'Загрузка...',
    loadingMap: 'Загрузка карты...',
    results: 'результатов',
    map: 'Карта',
    list: 'Список',
    dataSource: 'Источник данных',
    mockData: 'Демо данные',
    noPlacesFound: 'Места не найдены',
    noPlacesFoundDescription: 'Попробуйте изменить фильтры или искать в другом районе.',
    errorOccurred: 'Что-то пошло не так',
    tryAgain: 'Повторить',
    viewOnMap: 'На карте',
    
    // Place Types for legend
    fuel_station: 'АЗС',
    ev_charging: 'Зарядка',
    construction_shop: 'Магазин',
    cafe_restaurant: 'Кафе',
    
    // Theme
    lightMode: 'Светлая тема',
    darkMode: 'Темная тема',
    systemMode: 'Системная',
  },
  uz: {
    // Auth
    login: 'Kirish',
    register: "Ro'yxatdan o'tish",
    email: 'Elektron pochta',
    password: 'Parol',
    confirmPassword: 'Parolni tasdiqlang',
    createAccount: 'Hisob yaratish',
    welcomeBack: 'Xush kelibsiz',
    createYourAccount: 'Hisobingizni yarating',
    enterCredentials: "Kirish uchun ma'lumotlaringizni kiriting",
    joinCommunity: "Jamiyatimizga qo'shiling",
    
    // Navigation
    search: 'Joylarni qidirish...',
    dashboard: 'Boshqaruv paneli',
    profile: 'Profil',
    settings: 'Sozlamalar',
    logout: 'Chiqish',
    
    // Filters
    filters: 'Filtrlar',
    serviceType: 'Xizmat turi',
    fuelStation: 'Yoqilg\'i stansiyasi',
    evCharging: 'EV zaryadlash',
    constructionShop: "Qurilish do'koni",
    cafeRestaurant: 'Kafe / Restoran',
    distance: 'Masofa',
    sortBy: 'Saralash',
    nearest: 'Eng yaqin',
    highestRating: 'Yuqori reyting',
    mostReviews: "Ko'p sharhlar",
    applyFilters: 'Qo\'llash',
    clearFilters: 'Tozalash',
    
    // Map & Places
    yourLocation: 'Sizning joylashuvingiz',
    getDirections: "Yo'nalish",
    reviews: 'Sharhlar',
    noReviews: "Hali sharhlar yo'q",
    beFirstReview: "Birinchi bo'ling!",
    
    // Reviews
    writeReview: 'Sharh yozish',
    yourRating: 'Sizning bahoyingiz',
    yourReview: 'Sizning sharhingiz',
    submitReview: 'Yuborish',
    reviewPlaceholder: 'Tajribangizni ulashing...',
    
    // Common
    km: 'km',
    open: 'Ochiq',
    closed: "Yopiq",
    viewDetails: 'Batafsil',
    close: 'Yopish',
    loading: 'Yuklanmoqda...',
    loadingMap: 'Xarita yuklanmoqda...',
    results: 'natijalar',
    map: 'Xarita',
    list: "Ro'yxat",
    dataSource: "Ma'lumot manbai",
    mockData: 'Demo',
    noPlacesFound: 'Joy topilmadi',
    noPlacesFoundDescription: "Filtrlarni o'zgartiring yoki boshqa hududda qidiring.",
    errorOccurred: "Xatolik yuz berdi",
    tryAgain: "Qayta urinish",
    viewOnMap: 'Xaritada',
    
    // Place Types for legend
    fuel_station: 'Yoqilg\'i',
    ev_charging: 'Zaryadlash',
    construction_shop: "Do'kon",
    cafe_restaurant: 'Kafe',
    
    // Theme
    lightMode: "Yorug' rejim",
    darkMode: "Qorong'u rejim",
    systemMode: 'Tizim',
  },
} as const

export type TranslationKey = keyof typeof translations.en
