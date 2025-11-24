// ============================================
// MULTILANGUAGE DICTIONARY
// ============================================

const LANG = {
    az: {
        // Navigation
        vote: "Səs Ver",
        login: "Daxil Ol",
        logout: "Çıxış",
        home: "Ana Səhifə",
        candidates: "Namizədlər",
        results: "Nəticələr",
        admin: "Admin",
        dashboard: "Panellər",
        language: "Dil",
        
        // Voter Login
        voterLogin: "Vətəndaş Girişi",
        fullName: "Ad, Soyad",
        finCode: "FIN / Şəxsiyyət Kodu",
        dateOfBirth: "Doğum Tarixi",
        region: "Region",
        enterFullName: "Ad və soyadınızı daxil edin",
        enterFinCode: "FIN kodunuzu daxil edin (məs: AB1234567)",
        selectRegion: "Region seçin",
        alreadyVoted: "Siz artıq səs vermisiniz",
        deviceUsed: "Bu cihazdan artıq səs verilib",
        loginSuccess: "Giriş uğurla tamamlandı",
        qrCodeGenerated: "QR kod yaradıldı",
        
        // Candidates
        selectCandidate: "Namizəd seçin",
        watchVideo: "Video İzlə",
        voteFor: "Səs Ver",
        confirmVote: "Səsinizi bu namizədə vermək istədiyinizə əminsiniz?",
        voteSuccess: "Səsiniz uğurla qeydə alındı",
        thankYou: "Təşəkkürlər!",
        voteRecorded: "Səsiniz qeydə alındı",
        
        // Candidate Dashboard
        candidateDashboard: "Namizəd Paneli",
        welcome: "Salam",
        yourVotes: "Sizin səs nəticələriniz",
        totalVotes: "Ümumi Səslər",
        votesReceived: "Sizə verilən səslərin sayı",
        votersList: "Sizə Səs Verənlər",
        noVotesYet: "Sizə hələ səs verən yoxdur",
        firstVoteMessage: "İlk səsiniz gələndə burada görünəcək",
        voterName: "Ad Soyad",
        voterId: "Şəxsiyyət ID",
        votingTime: "Səsvermə Vaxtı",
        regionCol: "Region",
        
        // Admin Results
        adminPanel: "Admin Paneli",
        enterPin: "PIN kodunu daxil edin",
        electionResults: "Seçki Nəticələri",
        realTimeStats: "Real-vaxt statistika",
        totalVotesCount: "Ümumi Səslər",
        totalVoters: "İştirakçılar",
        candidateResults: "Namizədlərin Nəticələri",
        votes: "səs",
        percentage: "faiz",
        exportPdf: "PDF kimi ixrac et",
        voterTurnout: "İştirak nisbəti",
        votingActivity: "Səsvermə fəaliyyəti",
        
        // Admin Console
        adminConsole: "Admin Konsolu",
        systemControl: "Sistem İdarəetməsi",
        systemStatus: "Sistem Statusu",
        open: "AÇIQ",
        closed: "BAĞLI",
        votingDeadline: "Səsvermənin bitməsinə qalan vaxt",
        resetAllVotes: "Bütün səsləri sıfırla",
        resetCandidate: "Namizədin səslərini sıfırla",
        clearAuditLogs: "Audit jurnallarını təmizlə",
        exportAuditLogs: "Audit jurnallarını ixrac et",
        exportSystemData: "Sistem məlumatlarını ixrac et",
        toggleVoting: "Səsverməni aç/bağla",
        setCountdown: "Geri sayım təyin et",
        auditLogs: "Audit Jurnalları",
        searchLogs: "Jurnallarda axtar",
        event: "Hadisə",
        user: "İstifadəçi",
        device: "Cihaz",
        time: "Vaxt",
        
        // Common
        submit: "Təsdiq et",
        cancel: "Ləğv et",
        back: "Geri",
        next: "Növbəti",
        save: "Saxla",
        delete: "Sil",
        edit: "Redaktə et",
        close: "Bağla",
        search: "Axtar",
        filter: "Filtrlə",
        export: "İxrac et",
        refresh: "Yenilə",
        loading: "Yüklənir...",
        error: "Xəta",
        success: "Uğur",
        warning: "Xəbərdarlıq",
        info: "Məlumat",
        required: "Mütləqdir",
        optional: "İstəyə bağlıdır",
        invalid: "Yanlış",
        valid: "Düzgün",
        confirm: "Təsdiq et",
        yes: "Bəli",
        no: "Xeyr",
        
        // Validation
        fieldRequired: "Bu sahə mütləqdir",
        invalidFormat: "Yanlış format",
        minLength: "Minimum uzunluq",
        maxLength: "Maksimum uzunluq",
        
        // Video Modal
        watchIntroduction: "Təqdimatı izlə",
        closeVideo: "Videonu bağla",
        
        // QR Code
        yourQrCode: "Sizin QR kodunuz",
        scanQrCode: "QR kodu skan edin",
        
        // Dark Mode
        darkMode: "Qaranlıq rejim",
        lightMode: "İşıq rejim",
        
        // Regions
        baku: "Bakı",
        ganja: "Gəncə",
        sumgayit: "Sumqayıt",
        mingechevir: "Mingəçevir",
        lankaran: "Lənkəran",
        shirvan: "Şirvan",
        other: "Digər"
    },
    
    en: {
        // Navigation
        vote: "Vote",
        login: "Login",
        logout: "Logout",
        home: "Home",
        candidates: "Candidates",
        results: "Results",
        admin: "Admin",
        dashboard: "Dashboard",
        language: "Language",
        
        // Voter Login
        voterLogin: "Voter Login",
        fullName: "Full Name",
        finCode: "FIN / ID Code",
        dateOfBirth: "Date of Birth",
        region: "Region",
        enterFullName: "Enter your full name",
        enterFinCode: "Enter your FIN code (e.g., AB1234567)",
        selectRegion: "Select region",
        alreadyVoted: "You have already voted",
        deviceUsed: "This device has already been used to vote",
        loginSuccess: "Login successful",
        qrCodeGenerated: "QR code generated",
        
        // Candidates
        selectCandidate: "Select Candidate",
        watchVideo: "Watch Video",
        voteFor: "Vote",
        confirmVote: "Are you sure you want to vote for this candidate?",
        voteSuccess: "Your vote has been recorded successfully",
        thankYou: "Thank You!",
        voteRecorded: "Your vote has been recorded",
        
        // Candidate Dashboard
        candidateDashboard: "Candidate Dashboard",
        welcome: "Hello",
        yourVotes: "Your Vote Results",
        totalVotes: "Total Votes",
        votesReceived: "Number of votes received",
        votersList: "Voters Who Voted for You",
        noVotesYet: "No one has voted for you yet",
        firstVoteMessage: "Your first vote will appear here",
        voterName: "Full Name",
        voterId: "ID",
        votingTime: "Voting Time",
        regionCol: "Region",
        
        // Admin Results
        adminPanel: "Admin Panel",
        enterPin: "Enter PIN code",
        electionResults: "Election Results",
        realTimeStats: "Real-time statistics",
        totalVotesCount: "Total Votes",
        totalVoters: "Participants",
        candidateResults: "Candidate Results",
        votes: "votes",
        percentage: "percent",
        exportPdf: "Export as PDF",
        voterTurnout: "Voter Turnout",
        votingActivity: "Voting Activity",
        
        // Admin Console
        adminConsole: "Admin Console",
        systemControl: "System Control",
        systemStatus: "System Status",
        open: "OPEN",
        closed: "CLOSED",
        votingDeadline: "Time remaining until voting ends",
        resetAllVotes: "Reset All Votes",
        resetCandidate: "Reset Candidate Votes",
        clearAuditLogs: "Clear Audit Logs",
        exportAuditLogs: "Export Audit Logs",
        exportSystemData: "Export System Data",
        toggleVoting: "Toggle Voting Open/Closed",
        setCountdown: "Set Countdown Timer",
        auditLogs: "Audit Logs",
        searchLogs: "Search Logs",
        event: "Event",
        user: "User",
        device: "Device",
        time: "Time",
        
        // Common
        submit: "Submit",
        cancel: "Cancel",
        back: "Back",
        next: "Next",
        save: "Save",
        delete: "Delete",
        edit: "Edit",
        close: "Close",
        search: "Search",
        filter: "Filter",
        export: "Export",
        refresh: "Refresh",
        loading: "Loading...",
        error: "Error",
        success: "Success",
        warning: "Warning",
        info: "Info",
        required: "Required",
        optional: "Optional",
        invalid: "Invalid",
        valid: "Valid",
        confirm: "Confirm",
        yes: "Yes",
        no: "No",
        
        // Validation
        fieldRequired: "This field is required",
        invalidFormat: "Invalid format",
        minLength: "Minimum length",
        maxLength: "Maximum length",
        
        // Video Modal
        watchIntroduction: "Watch Introduction",
        closeVideo: "Close Video",
        
        // QR Code
        yourQrCode: "Your QR Code",
        scanQrCode: "Scan QR Code",
        
        // Dark Mode
        darkMode: "Dark Mode",
        lightMode: "Light Mode",
        
        // Regions
        baku: "Baku",
        ganja: "Ganja",
        sumgayit: "Sumgayit",
        mingechevir: "Mingechevir",
        lankaran: "Lankaran",
        shirvan: "Shirvan",
        other: "Other"
    },
    
    ru: {
        // Navigation
        vote: "Голосовать",
        login: "Войти",
        logout: "Выйти",
        home: "Главная",
        candidates: "Кандидаты",
        results: "Результаты",
        admin: "Админ",
        dashboard: "Панель",
        language: "Язык",
        
        // Voter Login
        voterLogin: "Вход для избирателей",
        fullName: "Полное имя",
        finCode: "ФИН / Код удостоверения",
        dateOfBirth: "Дата рождения",
        region: "Регион",
        enterFullName: "Введите ваше полное имя",
        enterFinCode: "Введите ваш ФИН код (например, AB1234567)",
        selectRegion: "Выберите регион",
        alreadyVoted: "Вы уже проголосовали",
        deviceUsed: "Это устройство уже использовалось для голосования",
        loginSuccess: "Вход выполнен успешно",
        qrCodeGenerated: "QR код создан",
        
        // Candidates
        selectCandidate: "Выберите кандидата",
        watchVideo: "Смотреть видео",
        voteFor: "Голосовать",
        confirmVote: "Вы уверены, что хотите проголосовать за этого кандидата?",
        voteSuccess: "Ваш голос успешно записан",
        thankYou: "Спасибо!",
        voteRecorded: "Ваш голос записан",
        
        // Candidate Dashboard
        candidateDashboard: "Панель кандидата",
        welcome: "Здравствуйте",
        yourVotes: "Ваши результаты голосования",
        totalVotes: "Всего голосов",
        votesReceived: "Количество полученных голосов",
        votersList: "Избиратели, проголосовавшие за вас",
        noVotesYet: "За вас еще никто не проголосовал",
        firstVoteMessage: "Ваш первый голос появится здесь",
        voterName: "Полное имя",
        voterId: "ID",
        votingTime: "Время голосования",
        regionCol: "Регион",
        
        // Admin Results
        adminPanel: "Админ панель",
        enterPin: "Введите PIN код",
        electionResults: "Результаты выборов",
        realTimeStats: "Статистика в реальном времени",
        totalVotesCount: "Всего голосов",
        totalVoters: "Участники",
        candidateResults: "Результаты кандидатов",
        votes: "голосов",
        percentage: "процентов",
        exportPdf: "Экспорт в PDF",
        voterTurnout: "Явка избирателей",
        votingActivity: "Активность голосования",
        
        // Admin Console
        adminConsole: "Админ консоль",
        systemControl: "Управление системой",
        systemStatus: "Статус системы",
        open: "ОТКРЫТО",
        closed: "ЗАКРЫТО",
        votingDeadline: "Оставшееся время до окончания голосования",
        resetAllVotes: "Сбросить все голоса",
        resetCandidate: "Сбросить голоса кандидата",
        clearAuditLogs: "Очистить журналы аудита",
        exportAuditLogs: "Экспорт журналов аудита",
        exportSystemData: "Экспорт данных системы",
        toggleVoting: "Открыть/закрыть голосование",
        setCountdown: "Установить таймер обратного отсчета",
        auditLogs: "Журналы аудита",
        searchLogs: "Поиск в журналах",
        event: "Событие",
        user: "Пользователь",
        device: "Устройство",
        time: "Время",
        
        // Common
        submit: "Подтвердить",
        cancel: "Отмена",
        back: "Назад",
        next: "Далее",
        save: "Сохранить",
        delete: "Удалить",
        edit: "Редактировать",
        close: "Закрыть",
        search: "Поиск",
        filter: "Фильтр",
        export: "Экспорт",
        refresh: "Обновить",
        loading: "Загрузка...",
        error: "Ошибка",
        success: "Успех",
        warning: "Предупреждение",
        info: "Информация",
        required: "Обязательно",
        optional: "Необязательно",
        invalid: "Неверно",
        valid: "Верно",
        confirm: "Подтвердить",
        yes: "Да",
        no: "Нет",
        
        // Validation
        fieldRequired: "Это поле обязательно",
        invalidFormat: "Неверный формат",
        minLength: "Минимальная длина",
        maxLength: "Максимальная длина",
        
        // Video Modal
        watchIntroduction: "Смотреть представление",
        closeVideo: "Закрыть видео",
        
        // QR Code
        yourQrCode: "Ваш QR код",
        scanQrCode: "Сканировать QR код",
        
        // Dark Mode
        darkMode: "Темный режим",
        lightMode: "Светлый режим",
        
        // Regions
        baku: "Баку",
        ganja: "Гянджа",
        sumgayit: "Сумгаит",
        mingechevir: "Мингечаур",
        lankaran: "Ленкорань",
        shirvan: "Ширван",
        other: "Другое"
    }
};

// Current language
let currentLang = localStorage.getItem('voting_system_lang') || 'az';

// Get translation function
function t(key) {
    return LANG[currentLang]?.[key] || key || '';
}

// Set language
function setLanguage(lang) {
    if (LANG[lang]) {
        currentLang = lang;
        localStorage.setItem('voting_system_lang', lang);
        updatePageLanguage();
    }
}

// Update all text on page
function updatePageLanguage() {
    document.querySelectorAll('[data-lang]').forEach(el => {
        const key = el.getAttribute('data-lang');
        const text = t(key);
        if (text) {
            if (el.tagName === 'INPUT' && el.type !== 'submit' && el.type !== 'button') {
                el.placeholder = text;
            } else if (el.tagName === 'LABEL') {
                el.textContent = text;
            } else {
                el.textContent = text;
            }
        }
    });
}

