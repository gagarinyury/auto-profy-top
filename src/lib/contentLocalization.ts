const normalizeLanguage = (language: string) => {
  if (language.startsWith('fr')) return 'fr';
  if (language.startsWith('ru')) return 'ru';
  return 'en';
};

const translateFromMap = (
  value: string,
  language: string,
  map: Record<string, { fr: string; ru: string }>
) => {
  const locale = normalizeLanguage(language);

  if (locale === 'en') {
    return value;
  }

  return map[value]?.[locale] ?? value;
};

const colorMap: Record<string, { fr: string; ru: string }> = {
  Black: { fr: 'Noir', ru: 'Черный' },
  'Black Sapphire': { fr: 'Noir saphir', ru: 'Черный сапфир' },
  'Carpathian Grey': { fr: 'Gris Carpathian', ru: 'Карпатский серый' },
  'Cool Silver': { fr: 'Argent froid', ru: 'Холодное серебро' },
  'Daytona Grey Pearl': { fr: 'Gris Daytona nacré', ru: 'Серый Daytona с перламутром' },
  'Fuji White': { fr: 'Blanc Fuji', ru: 'Белый Fuji' },
  'Ice Blue Metallic': { fr: 'Bleu glace métallisé', ru: 'Ледяной синий металлик' },
  'Light grey with red accents': { fr: 'Gris clair avec accents rouges', ru: 'Светло-серый с красными акцентами' },
  'Midnight Blue': { fr: 'Bleu nuit', ru: 'Полуночно-синий' },
  'Mineral Grey': { fr: 'Gris minéral', ru: 'Минеральный серый' },
  'Platinum Grey': { fr: 'Gris platine', ru: 'Платиновый серый' },
  'Selenite Grey': { fr: 'Gris sélénite', ru: 'Серый селенит' },
  'Shark Grey': { fr: 'Gris requin', ru: 'Акулий серый' },
  'Silver-gold metallic': { fr: 'Argent-or métallisé', ru: 'Серебристо-золотой металлик' },
  'Silver-grey': { fr: 'Gris argent', ru: 'Серебристо-серый' },
  'Ultra Blue': { fr: 'Bleu intense', ru: 'Насыщенный синий' },
  White: { fr: 'Blanc', ru: 'Белый' },
  'White pearl with black accents': { fr: 'Blanc nacré avec accents noirs', ru: 'Белый перламутр с черными акцентами' },
  'White with black elements': { fr: 'Blanc avec éléments noirs', ru: 'Белый с черными элементами' },
  'White with red stripes and UK flag mirrors': {
    fr: 'Blanc avec bandes rouges et rétroviseurs Union Jack',
    ru: 'Белый с красными полосами и зеркалами Union Jack',
  },
};

const featureMap: Record<string, { fr: string; ru: string }> = {
  '12m² cargo space': { fr: 'Espace de chargement de 12 m²', ru: 'Грузовой отсек 12 м²' },
  '200km/day limit': { fr: 'Limite de 200 km/jour', ru: 'Лимит 200 км в день' },
  '3 diff locks': { fr: '3 blocages de différentiel', ru: '3 блокировки дифференциала' },
  '4MATIC AWD': { fr: 'Transmission intégrale 4MATIC', ru: 'Полный привод 4MATIC' },
  '4WD': { fr: 'Transmission 4x4', ru: 'Полный привод 4x4' },
  '50cc engine': { fr: 'Moteur 50 cm³', ru: 'Двигатель 50 см³' },
  '6 seats': { fr: '6 places', ru: '6 мест' },
  '7 seats': { fr: '7 places', ru: '7 мест' },
  '7G-Tronic': { fr: 'Boîte 7G-Tronic', ru: 'Коробка 7G-Tronic' },
  '8 seats': { fr: '8 places', ru: '8 мест' },
  'AMG styling': { fr: 'Pack esthétique AMG', ru: 'AMG-стайлинг' },
  AWD: { fr: 'Transmission intégrale', ru: 'Полный привод' },
  'Adaptive cruise': { fr: 'Régulateur adaptatif', ru: 'Адаптивный круиз-контроль' },
  'Air suspension': { fr: 'Suspension pneumatique', ru: 'Пневмоподвеска' },
  'Ambient lighting': { fr: 'Éclairage d’ambiance', ru: 'Контурная подсветка' },
  'Autobiography trim': { fr: 'Version Autobiography', ru: 'Комплектация Autobiography' },
  Automatic: { fr: 'Automatique', ru: 'Автоматическая коробка' },
  Autopilot: { fr: 'Assistant de conduite', ru: 'Автопилот' },
  'Bang & Olufsen sound': { fr: 'Audio Bang & Olufsen', ru: 'Аудиосистема Bang & Olufsen' },
  Bluetooth: { fr: 'Bluetooth', ru: 'Bluetooth' },
  'Bose sound': { fr: 'Audio Bose', ru: 'Аудиосистема Bose' },
  'Burmester sound': { fr: 'Audio Burmester', ru: 'Аудиосистема Burmester' },
  'Canvas roof': { fr: 'Toit en toile', ru: 'Тканевая крыша' },
  'Climate control': { fr: 'Climatisation automatique', ru: 'Климат-контроль' },
  Compact: { fr: 'Format compact', ru: 'Компактный формат' },
  'Coupé styling': { fr: 'Style coupé', ru: 'Стилистика купе' },
  'Cruise control': { fr: 'Régulateur de vitesse', ru: 'Круиз-контроль' },
  'DS Active Scan': { fr: 'DS Active Scan', ru: 'DS Active Scan' },
  'DS styling': { fr: 'Дизайн DS', ru: 'Фирменный стиль DS' },
  'DS wings': { fr: 'Calandre DS Wings', ru: 'Решетка DS Wings' },
  'Drive select': { fr: 'Sélecteur de modes de conduite', ru: 'Выбор режимов движения' },
  'Easy parking': { fr: 'Легкая парковка', ru: 'Легко парковать' },
  Electric: { fr: 'Électrique', ru: 'Электропривод' },
  'Flexible seating': { fr: 'Салон-трансформер', ru: 'Гибкая конфигурация салона' },
  'Floating roof': { fr: 'Toit flottant', ru: 'Парящая крыша' },
  'Focal audio': { fr: 'Аудиосистема Focal', ru: 'Аудиосистема Focal' },
  'Fuel efficient': { fr: 'Экономичный расход', ru: 'Экономичный расход' },
  GPS: { fr: 'GPS', ru: 'GPS' },
  'GT styling': { fr: 'Стиль GT', ru: 'GT-стайлинг' },
  'Glass roof': { fr: 'Стеклянная крыша', ru: 'Стеклянная крыша' },
  'Hardtop convertible': { fr: 'Кабриолет с жесткой крышей', ru: 'Кабриолет с жесткой крышей' },
  'Heated seats': { fr: 'Сиденья с подогревом', ru: 'Подогрев сидений' },
  'High ground clearance': { fr: 'Высокий клиренс', ru: 'Высокий дорожный просвет' },
  'LED claws': { fr: 'Светодиодные “когти”', ru: 'Светодиодные “когти”' },
  'LED light bar': { fr: 'Светодиодная полоса', ru: 'Светодиодная линия' },
  'Large cargo space': { fr: 'Просторный грузовой отсек', ru: 'Большой грузовой отсек' },
  'Leather seats': { fr: 'Кожаный салон', ru: 'Кожаный салон' },
  'Long wheelbase': { fr: 'Длинная база', ru: 'Длинная база' },
  'Massage seats': { fr: 'Массаж сидений', ru: 'Массаж сидений' },
  'Meridian sound': { fr: 'Аудиосистема Meridian', ru: 'Аудиосистема Meridian' },
  'Night Vision': { fr: 'Ночное видение', ru: 'Ночное видение' },
  'No license required': { fr: 'Без прав', ru: 'Не нужны права' },
  PDK: { fr: 'Коробка PDK', ru: 'Коробка PDK' },
  'Panoramic roof': { fr: 'Панорамная крыша', ru: 'Панорамная крыша' },
  'Parking assist': { fr: 'Помощь при парковке', ru: 'Помощь при парковке' },
  'Parking sensors': { fr: 'Парктроники', ru: 'Парктроники' },
  'Premium audio': { fr: 'Премиальная аудиосистема', ru: 'Премиальная аудиосистема' },
  'Premium sound': { fr: 'Премиальный звук', ru: 'Премиальный звук' },
  'Rear AC': { fr: 'Кондиционер для заднего ряда', ru: 'Кондиционер для заднего ряда' },
  'Rear entertainment': { fr: 'Развлечения для заднего ряда', ru: 'Мультимедиа для заднего ряда' },
  'Red accents': { fr: 'Красные акценты', ru: 'Красные акценты' },
  'Red wheel accents': { fr: 'Красные акценты на колесах', ru: 'Красные акценты на дисках' },
  'S badge': { fr: 'Эмблема S', ru: 'Шильдик S' },
  'S-Line styling': { fr: 'Пакет S-Line', ru: 'Пакет S-Line' },
  'Safety systems': { fr: 'Системы безопасности', ru: 'Системы безопасности' },
  'Soft top': { fr: 'Мягкая крыша', ru: 'Мягкая крыша' },
  'Spacer trim': { fr: 'Версия Spacer', ru: 'Комплектация Spacer' },
  'Sport line': { fr: 'Пакет Sport Line', ru: 'Пакет Sport Line' },
  'Sport mode': { fr: 'Спортивный режим', ru: 'Спортивный режим' },
  'Sport seats': { fr: 'Спортивные сиденья', ru: 'Спортивные сиденья' },
  'Sport stripes': { fr: 'Спортивные полосы', ru: 'Спортивные полосы' },
  'Stepped roof': { fr: 'Ступенчатая крыша', ru: 'Ступенчатая крыша' },
  Sunroof: { fr: 'Люк', ru: 'Люк' },
  'Swarovski trim': { fr: 'Декор Swarovski', ru: 'Декор Swarovski' },
  'Terrain Response': { fr: 'Terrain Response', ru: 'Terrain Response' },
  'Tow hitch': { fr: 'Фаркоп', ru: 'Фаркоп' },
  'UK flag mirrors': { fr: 'Зеркала Union Jack', ru: 'Зеркала Union Jack' },
  USB: { fr: 'USB', ru: 'USB' },
  'USB charging': { fr: 'USB-зарядка', ru: 'USB-зарядка' },
  'Under-seat storage': { fr: 'Отсек под сиденьем', ru: 'Багажный отсек под сиденьем' },
  'Virtual cockpit': { fr: 'Virtual Cockpit', ru: 'Virtual Cockpit' },
  XLine: { fr: 'Пакет XLine', ru: 'Пакет XLine' },
  'i-Cockpit': { fr: 'i-Cockpit', ru: 'i-Cockpit' },
  iDrive: { fr: 'iDrive', ru: 'iDrive' },
};

const testimonialQuoteMap: Record<string, { fr: string; ru: string }> = {
  'Exceptional service! The Mercedes E300 Cabriolet was immaculate and made our trip to Monaco unforgettable. Highly recommend!': {
    fr: 'Service exceptionnel. La Mercedes E300 Cabriolet était impeccable et a rendu notre séjour à Monaco inoubliable. Je recommande vivement.',
    ru: 'Исключительный сервис. Mercedes E300 Cabriolet был в идеальном состоянии и сделал нашу поездку в Монако незабываемой. Очень рекомендую.',
  },
  'Professional team, seamless booking process. The Range Rover Sport was perfect for our family vacation along the coast.': {
    fr: 'Équipe très professionnelle, réservation fluide du début à la fin. Le Range Rover Sport était parfait pour nos vacances en famille sur la côte.',
    ru: 'Профессиональная команда и очень удобное бронирование. Range Rover Sport идеально подошел для семейного отдыха на побережье.',
  },
  'Best car rental experience on the French Riviera. The Porsche 911 was a dream to drive. Will definitely return!': {
    fr: 'Ma meilleure expérience de location sur la Côte d’Azur. La Porsche 911 était un vrai rêve à conduire. Je reviendrai sans hésiter.',
    ru: 'Лучший опыт аренды авто на Лазурном Берегу. Porsche 911 оказался машиной мечты. Обязательно вернусь снова.',
  },
  'The team went above and beyond to accommodate our requests. The Mini Countryman was perfect for exploring Nice.': {
    fr: 'L’équipe a fait bien plus que prévu pour répondre à nos demandes. Le Mini Countryman était parfait pour découvrir Nice.',
    ru: 'Команда сделала даже больше, чем мы ожидали. Mini Countryman отлично подошел для поездок по Ницце.',
  },
  'Outstanding fleet of vehicles. The Mercedes G500 turned heads everywhere we went. Premium service all around.': {
    fr: 'Flotte remarquable. Le Mercedes G500 attirait tous les regards partout où nous allions. Service premium à tous les niveaux.',
    ru: 'Впечатляющий автопарк. Mercedes G500 привлекал внимание везде, где мы появлялись. Премиальный сервис во всем.',
  },
  'From booking to return, everything was perfect. The Audi A5 Cabriolet was pristine and drove beautifully.': {
    fr: 'De la réservation au retour, tout a été parfait. L’Audi A5 Cabriolet était irréprochable et très agréable à conduire.',
    ru: 'От бронирования до возврата все прошло идеально. Audi A5 Cabriolet был безупречен и великолепно вел себя на дороге.',
  },
};

const testimonialDateMap: Record<string, { fr: string; ru: string }> = {
  'March 2025': { fr: 'mars 2025', ru: 'март 2025' },
  'February 2025': { fr: 'février 2025', ru: 'февраль 2025' },
  'January 2025': { fr: 'janvier 2025', ru: 'январь 2025' },
  'December 2024': { fr: 'décembre 2024', ru: 'декабрь 2024' },
  'November 2024': { fr: 'novembre 2024', ru: 'ноябрь 2024' },
  'October 2024': { fr: 'octobre 2024', ru: 'октябрь 2024' },
};

const faqQuestionMap: Record<string, { fr: string; ru: string }> = {
  'What documents do I need to rent a car?': {
    fr: 'Quels documents sont nécessaires pour louer une voiture ?',
    ru: 'Какие документы нужны для аренды автомобиля?',
  },
  'Is there a mileage limit?': {
    fr: 'Y a-t-il une limite de kilométrage ?',
    ru: 'Есть ли ограничение по пробегу?',
  },
  'Can I pick up the car at the airport?': {
    fr: 'Puis-je récupérer le véhicule à l’aéroport ?',
    ru: 'Можно ли получить автомобиль в аэропорту?',
  },
  'What is the cancellation policy?': {
    fr: 'Quelle est la politique d’annulation ?',
    ru: 'Какие условия отмены бронирования?',
  },
  'Is insurance included?': {
    fr: 'L’assurance est-elle incluse ?',
    ru: 'Включена ли страховка?',
  },
  'Can I drive to Italy or Switzerland?': {
    fr: 'Puis-je voyager en Italie ou en Suisse ?',
    ru: 'Можно ли выезжать в Италию или Швейцарию?',
  },
  'What happens if the car breaks down?': {
    fr: 'Que se passe-t-il en cas de panne ?',
    ru: 'Что делать в случае поломки автомобиля?',
  },
  'How is the security deposit handled?': {
    fr: 'Comment fonctionne la caution ?',
    ru: 'Как оформляется залог?',
  },
};

const faqAnswerMap: Record<string, { fr: string; ru: string }> = {
  'You will need a valid driver\'s license (held for at least 2 years), passport or ID card, and a credit card in the driver\'s name for the security deposit. For non-EU licenses, an International Driving Permit is recommended.': {
    fr: 'Vous aurez besoin d’un permis de conduire valide détenu depuis au moins 2 ans, d’un passeport ou d’une pièce d’identité, ainsi que d’une carte bancaire au nom du conducteur pour la caution. Pour les permis hors UE, un permis de conduire international est recommandé.',
    ru: 'Понадобятся действующие водительские права со стажем не менее 2 лет, паспорт или удостоверение личности, а также банковская карта на имя водителя для оформления залога. Для прав, выданных вне ЕС, рекомендуется международное водительское удостоверение.',
  },
  'Most of our vehicles include unlimited mileage within France. Some specialty vehicles and vans may have a daily limit (typically 200-300 km/day). Please check the specific vehicle details for exact terms.': {
    fr: 'La plupart de nos véhicules incluent un kilométrage illimité en France. Certains véhicules spéciaux et utilitaires peuvent avoir une limite journalière, généralement entre 200 et 300 km. Consultez la fiche du véhicule pour les conditions exactes.',
    ru: 'Большинство наших автомобилей предоставляется с неограниченным пробегом по Франции. Для некоторых специальных моделей и фургонов может действовать дневной лимит, обычно 200-300 км. Точные условия указаны в карточке автомобиля.',
  },
  'Yes! We offer delivery and pickup at Nice Côte d\'Azur Airport (NCE), as well as locations in Cannes, Monaco, and Menton. Airport delivery may incur an additional fee depending on the vehicle.': {
    fr: 'Oui. Nous proposons la livraison et la restitution à l’aéroport Nice Côte d’Azur, ainsi qu’à Cannes, Monaco et Menton. Une livraison à l’aéroport peut entraîner un supplément selon le véhicule choisi.',
    ru: 'Да. Мы организуем подачу и возврат автомобиля в аэропорту Ниццы, а также в Каннах, Монако и Ментоне. За подачу в аэропорт может взиматься дополнительная плата в зависимости от выбранной модели.',
  },
  'Cancellations made 7 days or more before the rental date receive a full refund. Cancellations 3-7 days before receive a 50% refund. Cancellations less than 3 days before are non-refundable.': {
    fr: 'En cas d’annulation 7 jours ou plus avant le début de la location, le remboursement est intégral. Entre 3 et 7 jours avant la location, le remboursement est de 50 %. À moins de 3 jours, la réservation n’est pas remboursable.',
    ru: 'При отмене за 7 и более дней до начала аренды мы возвращаем полную сумму. При отмене за 3-7 дней возвращается 50 %. Менее чем за 3 дня бронирование не подлежит возврату.',
  },
  'All rentals include basic third-party liability insurance. Comprehensive coverage (CDW) is available as an add-on. We recommend checking if your credit card provides rental car insurance coverage.': {
    fr: 'Toutes les locations incluent l’assurance responsabilité civile de base. Une couverture complète de type CDW peut être ajoutée en option. Nous vous conseillons également de vérifier les garanties liées à votre carte bancaire.',
    ru: 'Во все аренды уже включена базовая страховка гражданской ответственности. Полное покрытие типа CDW доступно как дополнительная опция. Также рекомендуем проверить страховое покрытие по вашей банковской карте.',
  },
  'Yes, cross-border travel to Italy, Switzerland, and other Schengen countries is permitted for most vehicles. Please inform us in advance as additional documentation may be required.': {
    fr: 'Oui, la circulation vers l’Italie, la Suisse et d’autres pays de l’espace Schengen est autorisée pour la plupart des véhicules. Merci de nous prévenir à l’avance, car des documents supplémentaires peuvent être nécessaires.',
    ru: 'Да, для большинства автомобилей разрешены поездки в Италию, Швейцарию и другие страны Шенгенской зоны. Пожалуйста, сообщите нам об этом заранее, так как могут понадобиться дополнительные документы.',
  },
  'We provide 24/7 roadside assistance. In case of a breakdown, call our emergency number and we will arrange for assistance or a replacement vehicle if necessary.': {
    fr: 'Nous assurons une assistance routière 24 h/24 et 7 j/7. En cas de panne, contactez notre numéro d’urgence et nous organiserons l’assistance ou un véhicule de remplacement si nécessaire.',
    ru: 'Мы предоставляем круглосуточную помощь на дороге. В случае поломки позвоните по нашему экстренному номеру, и мы организуем помощь или, при необходимости, замену автомобиля.',
  },
  'The security deposit is pre-authorized on your credit card at pickup and released within 3-5 business days after return, provided the vehicle is returned in the same condition.': {
    fr: 'La caution est préautorisée sur votre carte bancaire au moment de la remise du véhicule et débloquée sous 3 à 5 jours ouvrés après le retour, si le véhicule est rendu dans le même état.',
    ru: 'Залог предварительно блокируется на вашей банковской карте при выдаче автомобиля и разблокируется в течение 3-5 рабочих дней после возврата, если автомобиль возвращен в том же состоянии.',
  },
};

export const localizeCarColor = (value: string, language: string) =>
  translateFromMap(value, language, colorMap);

export const localizeCarFeature = (value: string, language: string) =>
  translateFromMap(value, language, featureMap);

export const localizeTestimonialQuote = (value: string, language: string) =>
  translateFromMap(value, language, testimonialQuoteMap);

export const localizeTestimonialDate = (value: string, language: string) =>
  translateFromMap(value, language, testimonialDateMap);

export const localizeFaqQuestion = (value: string, language: string) =>
  translateFromMap(value, language, faqQuestionMap);

export const localizeFaqAnswer = (value: string, language: string) =>
  translateFromMap(value, language, faqAnswerMap);
