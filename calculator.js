// Language translations
const translations = {
    az: {
        // Form labels
        title: "Seçki Ehtimalı Kalkulyatoru",
        subtitle: "Əsas amillər əsasında seçki şansınızı qiymətləndirin",
        personalInfo: "Şəxsi Məlumatlar",
        name: "Adınız",
        namePlaceholder: "Tam adınızı daxil edin",
        region: "Seçki Dairəsi",
        selectRegion: "Seçin...",
        baku: "Bakı",
        ganja: "Gəncə",
        sumgait: "Sumqayıt",
        other: "Digər",
        politicalBackground: "Siyasi Arxa Plan",
        experience: "Siyasi təcrübə (il)",
        years0: "0 il",
        years5: "5 il",
        years10: "10 il",
        years15: "15+ il",
        previousOffice: "Daha əvvəl dövlət vəzifəsində çalışmısınızmı?",
        officeNone: "Xeyr, heç vaxt",
        officeLocal: "Bəli, yerli səviyyədə",
        officeRegional: "Bəli, regional səviyyədə",
        officeNational: "Bəli, milli səviyyədə",
        campaignFactors: "Seçki Kampaniyası Faktorları",
        campaignBudget: "Kampaniya büdcəsi (AZN)",
        budget1: "5,000 AZN-dən az",
        budget2: "5,000 - 20,000 AZN",
        budget3: "20,000 - 50,000 AZN",
        budget4: "50,000 - 100,000 AZN",
        budget5: "100,000+ AZN",
        teamSize: "Kampaniya komandası",
        team1: "1-5 nəfər",
        team2: "5-15 nəfər",
        team3: "15-30 nəfər",
        team4: "30-50 nəfər",
        team5: "50+ nəfər",
        skills: "Bacarıqlar və İctimai Rəy",
        publicSpeaking: "İctimai nitq bacarığı",
        beginner: "Başlanğıc",
        intermediate: "Orta",
        expert: "Peşəkar",
        socialMedia: "Sosial media izləyiciləri",
        social1: "1000-dən az izləyici",
        social2: "1,000 - 10,000 izləyici",
        social3: "10,000 - 50,000 izləyici",
        social4: "50,000 - 200,000 izləyici",
        social5: "200,000+ izləyici",
        landscape: "Siyasi Mühit",
        partySupport: "Partiya dəstəyi",
        independent: "Müstəqil",
        minorParty: "Kiçik partiya",
        midParty: "Orta ölçülü partiya",
        majorParty: "Böyük partiya",
        rulingParty: "Hakim partiya",
        oppositionStrength: "Regionunuzda müxalifətin gücü",
        veryWeak: "Çox zəif",
        weak: "Zəif",
        moderate: "Orta",
        strong: "Güclü",
        veryStrong: "Çox güclü",
        calculate: "Hesabla",
        resultTitle: "Seçilmə Ehtimalınız",
        resultMessage: "Daxil etdiyiniz məlumatlara əsasən seçilmə ehtimalınız.",
        lowChance: "Hazırda seçilmə şansınız nisbətən aşağıdır. Kampaniyanızı gücləndirməyi düşünün.",
        mediumChance: "Seçilmə şansınız orta səviyyədədir, lakin yaxşılaşdırmaq üçün hələ yer var.",
        highChance: "Seçilmə şansınız yüksəkdir!",
        suggestion: "Tövsiyə",
        suggestion1: "Daha çox seçici ilə ünsiyyət qurmağa çalışın",
        suggestion2: "Sosial mediada daha aktiv olun",
        suggestion3: "Yerli problemlərə diqqət yetirin",
        suggestion4: "Partiya dəstəyi almağa çalışın",
        suggestion5: "Təcrübənizi artırmaq üçün kiçik vəzifələrdən başlaya bilərsiniz"
    },
    en: {
        title: "Election Probability Calculator",
        subtitle: "Assess your chances of being elected based on key factors",
        personalInfo: "Personal Information",
        name: "Your Name",
        namePlaceholder: "Enter your full name",
        region: "Electoral District",
        selectRegion: "Select...",
        baku: "Baku",
        ganja: "Ganja",
        sumgait: "Sumgait",
        other: "Other",
        politicalBackground: "Political Background",
        experience: "Years of Political Experience",
        years0: "0 years",
        years5: "5 years",
        years10: "10 years",
        years15: "15+ years",
        previousOffice: "Have you held public office before?",
        officeNone: "No, never",
        officeLocal: "Yes, at local level",
        officeRegional: "Yes, at regional level",
        officeNational: "Yes, at national level",
        campaignFactors: "Campaign Factors",
        campaignBudget: "Campaign Budget (AZN)",
        budget1: "Under 5,000 AZN",
        budget2: "5,000 - 20,000 AZN",
        budget3: "20,000 - 50,000 AZN",
        budget4: "50,000 - 100,000 AZN",
        budget5: "100,000+ AZN",
        teamSize: "Campaign Team Size",
        team1: "1-5 people",
        team2: "5-15 people",
        team3: "15-30 people",
        team4: "30-50 people",
        team5: "50+ people",
        skills: "Skills & Public Perception",
        publicSpeaking: "Public Speaking Skills",
        beginner: "Beginner",
        intermediate: "Intermediate",
        expert: "Expert",
        socialMedia: "Social Media Following",
        social1: "Less than 1,000 followers",
        social2: "1,000 - 10,000 followers",
        social3: "10,000 - 50,000 followers",
        social4: "50,000 - 200,000 followers",
        social5: "200,000+ followers",
        landscape: "Political Landscape",
        partySupport: "Party Support",
        independent: "Independent",
        minorParty: "Minor party",
        midParty: "Mid-sized party",
        majorParty: "Major party",
        rulingParty: "Ruling party",
        oppositionStrength: "Opposition Strength in Your Region",
        veryWeak: "Very weak",
        weak: "Weak",
        moderate: "Moderate",
        strong: "Strong",
        veryStrong: "Very strong",
        calculate: "Calculate",
        resultTitle: "Your Election Probability",
        resultMessage: "Based on your inputs, here's your estimated chance of being elected.",
        lowChance: "Your current chances of being elected are relatively low. Consider strengthening your campaign.",
        mediumChance: "You have a fair chance of being elected, but there is room for improvement.",
        highChance: "Your chances of being elected are strong!",
        suggestion: "Recommendations",
        suggestion1: "Try to connect with more voters directly",
        suggestion2: "Be more active on social media platforms",
        suggestion3: "Focus on local issues that matter to your constituents",
        suggestion4: "Consider seeking party endorsement",
        suggestion5: "Gain more experience by starting with smaller offices"
    },
    ru: {
        title: "Калькулятор Вероятности Победы на Выборах",
        subtitle: "Оцените свои шансы на избрание на основе ключевых факторов",
        personalInfo: "Личная Информация",
        name: "Ваше Имя",
        namePlaceholder: "Введите ваше полное имя",
        region: "Избирательный Округ",
        selectRegion: "Выберите...",
        baku: "Баку",
        ganja: "Гянджа",
        sumgait: "Сумгаит",
        other: "Другой",
        politicalBackground: "Политический Опыт",
        experience: "Опыт политической деятельности (лет)",
        years0: "0 лет",
        years5: "5 лет",
        years10: "10 лет",
        years15: "15+ лет",
        previousOffice: "Занимали ли вы ранее государственные должности?",
        officeNone: "Нет, никогда",
        officeLocal: "Да, на местном уровне",
        officeRegional: "Да, на региональном уровне",
        officeNational: "Да, на национальном уровне",
        campaignFactors: "Факторы Кампании",
        campaignBudget: "Бюджет кампании (в манатах)",
        budget1: "До 5 000 манат",
        budget2: "5 000 - 20 000 манат",
        budget3: "20 000 - 50 000 манат",
        budget4: "50 000 - 100 000 манат",
        budget5: "Более 100 000 манат",
        teamSize: "Размер команды",
        team1: "1-5 человек",
        team2: "5-15 человек",
        team3: "15-30 человек",
        team4: "30-50 человек",
        team5: "50+ человек",
        skills: "Навыки и Публичный Имидж",
        publicSpeaking: "Навыки публичных выступлений",
        beginner: "Начальный",
        intermediate: "Средний",
        expert: "Эксперт",
        socialMedia: "Аудитория в соцсетях",
        social1: "Менее 1 000 подписчиков",
        social2: "1 000 - 10 000 подписчиков",
        social3: "10 000 - 50 000 подписчиков",
        social4: "50 000 - 200 000 подписчиков",
        social5: "Более 200 000 подписчиков",
        landscape: "Политическая Обстановка",
        partySupport: "Поддержка партии",
        independent: "Независимый",
        minorParty: "Маленькая партия",
        midParty: "Средняя партия",
        majorParty: "Крупная партия",
        rulingParty: "Правящая партия",
        oppositionStrength: "Сила оппозиции в вашем регионе",
        veryWeak: "Очень слабая",
        weak: "Слабая",
        moderate: "Средняя",
        strong: "Сильная",
        veryStrong: "Очень сильная",
        calculate: "Рассчитать",
        resultTitle: "Ваша Вероятность Победы",
        resultMessage: "На основе введенных данных, ваша предполагаемая вероятность избрания.",
        lowChance: "В настоящее время ваши шансы на избрание относительно низки. Рассмотрите возможность усиления вашей кампании.",
        mediumChance: "У вас неплохие шансы на избрание, но есть возможности для улучшения.",
        highChance: "Ваши шансы на избрание высоки!",
        suggestion: "Рекомендации",
        suggestion1: "Попробуйте наладить прямой контакт с большим количеством избирателей",
        suggestion2: "Будьте активнее в социальных сетях",
        suggestion3: "Сосредоточьтесь на местных проблемах, которые важны для ваших избирателей",
        suggestion4: "Рассмотрите возможность получения поддержки партии",
        suggestion5: "Приобретите больше опыта, начав с более низких должностей"
    }
};

// Set default language from browser or localStorage
let currentLang = localStorage.getItem('language') || 'az';
if (!['az', 'en', 'ru'].includes(currentLang)) currentLang = 'az';

// Theme toggle functionality
const themeToggle = document.getElementById('themeToggle');
const darkIcon = themeToggle.querySelector('.fa-moon');
const lightIcon = themeToggle.querySelector('.fa-sun');

// Check for saved theme preference or use system preference
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
let currentTheme = localStorage.getItem('theme') || 
    (prefersDarkScheme.matches ? 'dark' : 'light');

// Apply the saved theme
function applyTheme() {
    if (currentTheme === 'dark') {
        document.body.classList.add('dark');
        darkIcon.style.display = 'none';
        lightIcon.style.display = 'block';
    } else {
        document.body.classList.remove('dark');
        darkIcon.style.display = 'block';
        lightIcon.style.display = 'none';
    }
}

// Toggle theme
themeToggle.addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', currentTheme);
    applyTheme();
});

// Function to translate the page
function translatePage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
    
    // Update HTML lang attribute
    document.documentElement.lang = lang;
    
    // Update direction for RTL languages
    if (lang === 'ar' || lang === 'fa' || lang === 'he') {
        document.body.dir = 'rtl';
    } else {
        document.body.dir = 'ltr';
    }

    // Translate all elements with data-translate attribute
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[lang] && translations[lang][key]) {
            if (element.tagName === 'INPUT' && element.hasAttribute('placeholder')) {
                element.placeholder = translations[lang][key];
            } else if (element.tagName === 'OPTION' && element.hasAttribute('data-translate')) {
                element.textContent = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });

    // Update select options
    document.querySelectorAll('select').forEach(select => {
        const selectedValue = select.value;
        const options = select.querySelectorAll('option');
        options.forEach(option => {
            if (option.hasAttribute('data-translate')) {
                const key = option.getAttribute('data-translate');
                if (translations[lang] && translations[lang][key]) {
                    option.textContent = translations[lang][key];
                }
            }
        });
        select.value = selectedValue; // Keep the selected value
    });

    // Update placeholders
    document.querySelectorAll('[data-placeholder]').forEach(element => {
        const key = element.getAttribute('data-placeholder');
        if (translations[lang] && translations[lang][key]) {
            element.placeholder = translations[lang][key];
        }
    });
}

// Language switcher
document.querySelectorAll('.lang-btn').forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        // Translate page
        translatePage(button.dataset.lang);
    });
});

// Calculate election probability
function calculateProbability() {
    let score = 0;
    let maxPossibleScore = 0;

    // Experience (up to 15 points)
    const experience = parseInt(document.getElementById('experience').value);
    score += Math.min(experience, 15);
    maxPossibleScore += 15;

    // Previous office (up to 15 points)
    const previousOffice = document.getElementById('previousOffice').value;
    const officeScores = {
        'none': 0,
        'local': 5,
        'regional': 10,
        'national': 15
    };
    score += officeScores[previousOffice] || 0;
    maxPossibleScore += 15;

    // Campaign budget (up to 10 points)
    const budget = parseInt(document.getElementById('campaignBudget').value);
    score += budget / 500;
    maxPossibleScore += 10;

    // Team size (up to 10 points)
    const teamSize = parseInt(document.getElementById('teamSize').value);
    score += Math.min(teamSize / 5, 10);
    maxPossibleScore += 10;

    // Public speaking (up to 10 points)
    const publicSpeaking = parseInt(document.getElementById('publicSpeaking').value);
    score += publicSpeaking;
    maxPossibleScore += 10;

    // Social media (up to 10 points)
    const socialMedia = parseInt(document.getElementById('socialMedia').value);
    score += socialMedia / 5;
    maxPossibleScore += 10;

    // Party support (up to 15 points)
    const partySupport = parseInt(document.getElementById('partySupport').value);
    score += partySupport / 60 * 15;
    maxPossibleScore += 15;

    // Opposition strength (up to 15 points)
    const oppositionStrength = parseInt(document.getElementById('oppositionStrength').value);
    score += oppositionStrength / 40 * 15;
    maxPossibleScore += 15;

    // Calculate percentage
    let percentage = Math.round((score / maxPossibleScore) * 100);
    percentage = Math.min(Math.max(percentage, 5), 95); // Keep between 5% and 95%

    return percentage;
}

// Update range value displays
function initializeRangeInputs() {
    const ranges = document.querySelectorAll('input[type="range"]');
    ranges.forEach(range => {
        const valueDisplay = document.createElement('div');
        valueDisplay.className = 'range-value';
        range.parentNode.insertBefore(valueDisplay, range.nextSibling);
        
        range.addEventListener('input', function() {
            const value = this.value;
            const max = this.max;
            const min = this.min;
            const percentage = ((value - min) / (max - min)) * 100;
            
            // Update the displayed value
            if (this.id === 'experience') {
                valueDisplay.textContent = value + (currentLang === 'en' ? ' years' : 
                                                  currentLang === 'ru' ? ' лет' : ' il');
            } else if (this.id === 'publicSpeaking') {
                let level = '';
                if (value <= 3) level = translations[currentLang].beginner;
                else if (value <= 7) level = translations[currentLang].intermediate;
                else level = translations[currentLang].expert;
                valueDisplay.textContent = value + ' - ' + level;
            }
            
            // Position the value display
            valueDisplay.style.left = `calc(${percentage}% + (${8 - percentage * 0.15}px))`;
        });
        
        // Trigger input event to set initial values
        range.dispatchEvent(new Event('input'));
    });
}

// Show results
function showResults(percentage) {
    const resultContainer = document.getElementById('resultContainer');
    const probabilityScore = document.getElementById('probabilityScore');
    const probabilityBar = document.getElementById('probabilityBar');
    const resultMessage = document.getElementById('resultMessage');
    const suggestions = document.getElementById('suggestions');

    // Update UI
    probabilityScore.textContent = percentage + '%';
    probabilityBar.style.width = percentage + '%';
    
    // Set result message and suggestions
    let message = '';
    let suggestion = '';
    let additionalSuggestions = [];
    
    if (percentage < 30) {
        message = translations[currentLang].lowChance;
        suggestion = translations[currentLang].suggestion;
        additionalSuggestions = [
            translations[currentLang].suggestion1,
            translations[currentLang].suggestion2,
            translations[currentLang].suggestion4
        ];
    } else if (percentage < 60) {
        message = translations[currentLang].mediumChance;
        suggestion = translations[currentLang].suggestion;
        additionalSuggestions = [
            translations[currentLang].suggestion1,
            translations[currentLang].suggestion3,
            translations[currentLang].suggestion5
        ];
    } else {
        message = translations[currentLang].highChance;
        suggestion = translations[currentLang].suggestion;
        additionalSuggestions = [
            translations[currentLang].suggestion3,
            translations[currentLang].suggestion5,
            "🎉 " + (currentLang === 'az' ? "Uğurlar!" : 
                     currentLang === 'ru' ? "Удачи!" : "Good luck!")
        ];
    }

    resultMessage.textContent = message;
    
    // Add suggestions
    suggestions.innerHTML = `
        <p><strong>${suggestion}:</strong></p>
        <ul>
            ${additionalSuggestions.map(s => `<li>${s}</li>`).join('')}
        </ul>
    `;

    // Show results
    resultContainer.style.display = 'block';
    
    // Smooth scroll to results
    resultContainer.scrollIntoView({ behavior: 'smooth' });
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Set active language button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        if (btn.dataset.lang === currentLang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // Initial translation
    translatePage(currentLang);
    applyTheme();

    // Initialize range inputs
    initializeRangeInputs();

    // Calculate button click handler
    const calculateBtn = document.getElementById('calculateBtn');
    calculateBtn.addEventListener('click', () => {
        const probability = calculateProbability();
        showResults(probability);
    });
});