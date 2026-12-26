"use strict";

/* ==============================
   LIFEOS - APPLICATION
   Part 1: Core, translations, dates
================================ */

const $ = (id) => document.getElementById(id);

const API = {
    tasks: "/api/tasks",
    files: "/api/files",
    journal: "/api/journal",
    settings: "/api/settings",
    stats: "/api/stats",
    assistant: "/api/assistant"
};

const translations = {
    fa: {
        dashboard: "داشبورد",
        tasks: "وظایف",
        planner: "برنامه‌ریز",
        files: "فایل‌ها",
        journal: "دفتر شخصی",
        analytics: "آمار و تحلیل",
        assistant: "دستیار هوشمند",
        settings: "تنظیمات",
        sidebarQuote: "قدم‌های کوچک، تغییرهای بزرگ.",
        newTask: "وظیفه جدید",
        workspace: "فضای شخصی تو",
        welcome: "به فضای خودت خوش آمدی.",
        welcomeSubtitle: "اینجا همه چیز برای مدیریت بهتر روزت کنار هم قرار دارد.",
        totalTasks: "کل وظایف",
        allYourTasks: "تمام وظایف ثبت‌شده",
        completedTasks: "انجام‌شده",
        finishedTasks: "وظایف تکمیل‌شده",
        pendingTasks: "باقی‌مانده",
        waitingTasks: "وظایف در انتظار",
        completionRate: "درصد پیشرفت",
        yourProgress: "میزان پیشرفت تو",
        overview: "نمای کلی",
        todayTasks: "وظایف امروز",
        viewAll: "مشاهده همه",
        noTasks: "هنوز وظیفه‌ای ثبت نشده است.",
        yourJourney: "مسیر پیشرفت",
        progress: "پیشرفت تو",
        completed: "تکمیل‌شده",
        progressDescription: "هر وظیفه کوچک، یک قدم به جلو است.",
        dailyInspiration: "جمله امروز",
        smartCompanion: "همراه هوشمند",
        assistantDescription: "برای مرتب‌کردن برنامه‌ها و فکرهایت از دستیار کمک بگیر.",
        openAssistant: "باز کردن دستیار",
        manageTasks: "مدیریت وظایف",
        manageTasksDescription: "وظایفت را ثبت کن، اولویت بده و پیشرفتت را دنبال کن.",
        addNewTask: "افزودن وظیفه جدید",
        taskTitle: "عنوان وظیفه",
        taskDate: "تاریخ",
        priority: "اولویت",
        priorityLow: "کم",
        priorityNormal: "معمولی",
        priorityMedium: "متوسط",
        priorityHigh: "زیاد",
        priorityUrgent: "ضروری",
        saveTask: "ثبت وظیفه",
        yourTasks: "فهرست وظایف",
        filterAll: "همه",
        filterPending: "در انتظار",
        filterCompleted: "انجام‌شده",
        plannerTitle: "برنامه‌ریز شخصی",
        plannerDescription: "برنامه روزانه‌ات را در یک نگاه مدیریت کن.",
        scheduledTasks: "وظایف برنامه‌ریزی‌شده",
        basedOnDates: "بر اساس تاریخ وظایف",
        plannerEmpty: "با ثبت تاریخ برای وظایفت، برنامه‌ات اینجا نمایش داده می‌شود.",
        myFiles: "فضای فایل‌های من",
        filesDescription: "فایل‌ها، تصاویر، ویدئوها و یادداشت‌هایت را یک‌جا نگه دار.",
        uploadFiles: "بارگذاری فایل",
        chooseFiles: "برای انتخاب فایل کلیک کن",
        fileTypes: "تصویر، ویدئو، صوت و اسناد",
        upload: "بارگذاری",
        savedFiles: "فایل‌های ذخیره‌شده",
        noFiles: "هنوز فایلی بارگذاری نشده است.",
        journalTitle: "دفتر شخصی من",
        journalDescription: "برای فکرها، اتفاق‌ها و احساساتت فضایی داشته باش.",
        entryTitle: "عنوان یادداشت",
        yourMood: "حال امروزت",
        moodHappy: "خوب و پرانرژی",
        moodCalm: "آرام",
        moodNormal: "معمولی",
        moodTired: "خسته",
        moodStressed: "پراسترس",
        writeThoughts: "یادداشتت",
        saveEntry: "ذخیره یادداشت",
        pastEntries: "یادداشت‌های قبلی",
        noEntries: "هنوز یادداشتی ثبت نشده است.",
        breathingTitle: "یک مکث کوتاه",
        breathingDescription: "چند لحظه برای آرام‌شدن و تمرکز دوباره وقت بگذار.",
        ready: "آماده‌ای؟",
        startBreathing: "شروع تمرین",
        analyticsTitle: "آمار و تحلیل",
        analyticsDescription: "نگاهی به روند انجام وظایف و پیشرفتت.",
        taskOverview: "نمای کلی وظایف",
        assistantTitle: "دستیار هوشمند",
        assistantPageDescription: "برای برنامه‌ریزی و مرتب‌کردن کارهایت از دستیار کمک بگیر.",
        assistantReady: "آماده پاسخ‌گویی",
        assistantWelcome: "سلام! می‌توانی درباره برنامه‌ریزی، وظایف و مدیریت روزت از من کمک بگیری.",
        assistantPlaceholder: "پیامت را بنویس...",
        assistantDisclaimer: "پاسخ‌های پایه درون برنامه ارائه می‌شوند. اتصال به هوش مصنوعی آنلاین به تنظیم API نیاز دارد.",
        settingsTitle: "تنظیمات فضای شخصی",
        settingsDescription: "ظاهر و نحوه نمایش برنامه را مطابق سلیقه‌ات تنظیم کن.",
        languageSetting: "زبان برنامه",
        languageDescription: "زبان فارسی یا انگلیسی را انتخاب کن.",
        calendarSetting: "تقویم",
        calendarDescription: "نوع تقویم مورد استفاده را انتخاب کن.",
        jalaliCalendar: "شمسی",
        gregorianCalendar: "میلادی",
        themeSetting: "پوسته برنامه",
        themeDescription: "حالت تاریک یا روشن را انتخاب کن.",
        darkTheme: "تاریک",
        lightTheme: "روشن",
        notificationsSetting: "اعلان‌ها",
        notificationsDescription: "برای یادآوری وظایف اجازه اعلان بده.",
        enableNotifications: "فعال‌سازی اعلان‌ها",
        musicSetting: "موسیقی پس‌زمینه",
        musicDescription: "موسیقی دلخواهت را انتخاب و کنترل کن.",
        openMusic: "باز کردن پخش‌کننده",
        saveSettings: "ذخیره تنظیمات",
        musicPlayer: "پخش‌کننده موسیقی",
        chooseAudio: "انتخاب فایل صوتی از دستگاه",
        play: "پخش",
        pause: "توقف موقت",
        stop: "قطع",
        volume: "بلندی صدا",
        footerText: "ساخته‌شده برای مدیریت بهتر زندگی",
        delete: "حذف",
        taskSaved: "وظیفه با موفقیت ثبت شد.",
        taskError: "ثبت وظیفه انجام نشد.",
        fileUploaded: "فایل با موفقیت بارگذاری شد.",
        fileError: "بارگذاری فایل انجام نشد.",
        entrySaved: "یادداشت ذخیره شد.",
        entryError: "ذخیره یادداشت انجام نشد.",
        settingsSaved: "تنظیمات ذخیره شد.",
        settingsError: "ذخیره تنظیمات انجام نشد.",
        noDate: "بدون تاریخ",
        noTitle: "بدون عنوان",
        noContent: "بدون توضیحات",
        confirmDelete: "از حذف این مورد مطمئنی؟",
        notificationDenied: "اجازه اعلان در مرورگر داده نشد.",
        notificationEnabled: "اعلان‌ها فعال شدند.",
        musicNotSelected: "ابتدا یک فایل صوتی انتخاب کن.",
        musicPlaying: "موسیقی در حال پخش است.",
        musicStopped: "پخش موسیقی متوقف شد.",
        breathingIn: "دم",
        breathingOut: "بازدم",
        breathingDone: "تمام شد",
        sendError: "ارسال پیام انجام نشد.",
        assistantThinking: "در حال بررسی...",
        taskDeleted: "وظیفه حذف شد.",
        fileDeleted: "فایل حذف شد.",
        entryDeleted: "یادداشت حذف شد.",
        today: "امروز",
        tomorrow: "فردا",
        unknown: "نامشخص"
    },

    en: {
        dashboard: "Dashboard",
        tasks: "Tasks",
        planner: "Planner",
        files: "Files",
        journal: "Journal",
        analytics: "Analytics",
        assistant: "AI Assistant",
        settings: "Settings",
        sidebarQuote: "Small steps, big changes.",
        newTask: "New task",
        workspace: "YOUR PERSONAL SPACE",
        welcome: "Welcome to your space.",
        welcomeSubtitle: "Everything you need to manage your day, in one place.",
        totalTasks: "Total tasks",
        allYourTasks: "All registered tasks",
        completedTasks: "Completed",
        finishedTasks: "Finished tasks",
        pendingTasks: "Pending",
        waitingTasks: "Tasks waiting",
        completionRate: "Progress rate",
        yourProgress: "Your progress",
        overview: "OVERVIEW",
        todayTasks: "Today's tasks",
        viewAll: "View all",
        noTasks: "No tasks have been added yet.",
        yourJourney: "YOUR JOURNEY",
        progress: "Your progress",
        completed: "Completed",
        progressDescription: "Every small task is a step forward.",
        dailyInspiration: "DAILY INSPIRATION",
        smartCompanion: "Smart companion",
        assistantDescription: "Get help organizing your plans and thoughts.",
        openAssistant: "Open assistant",
        manageTasks: "Task management",
        manageTasksDescription: "Add tasks, set priorities and track your progress.",
        addNewTask: "Add a new task",
        taskTitle: "Task title",
        taskDate: "Date",
        priority: "Priority",
        priorityLow: "Low",
        priorityNormal: "Normal",
        priorityMedium: "Medium",
        priorityHigh: "High",
        priorityUrgent: "Urgent",
        saveTask: "Save task",
        yourTasks: "Your tasks",
        filterAll: "All",
        filterPending: "Pending",
        filterCompleted: "Completed",
        plannerTitle: "Personal planner",
        plannerDescription: "Manage your daily schedule at a glance.",
        scheduledTasks: "Scheduled tasks",
        basedOnDates: "Based on task dates",
        plannerEmpty: "Add dates to your tasks to see your schedule here.",
        myFiles: "My files",
        filesDescription: "Keep your files, images, videos and notes in one place.",
        uploadFiles: "Upload files",
        chooseFiles: "Click to choose files",
        fileTypes: "Images, videos, audio and documents",
        upload: "Upload",
        savedFiles: "Saved files",
        noFiles: "No files uploaded yet.",
        journalTitle: "My journal",
        journalDescription: "Make space for your thoughts, events and feelings.",
        entryTitle: "Entry title",
        yourMood: "Your mood",
        moodHappy: "Happy and energetic",
        moodCalm: "Calm",
        moodNormal: "Normal",
        moodTired: "Tired",
        moodStressed: "Stressed",
        writeThoughts: "Your notes",
        saveEntry: "Save entry",
        pastEntries: "Previous entries",
        noEntries: "No journal entries yet.",
        breathingTitle: "A short pause",
        breathingDescription: "Take a moment to relax and refocus.",
        ready: "Ready?",
        startBreathing: "Start exercise",
        analyticsTitle: "Analytics",
        analyticsDescription: "Review your task activity and progress.",
        taskOverview: "Task overview",
        assistantTitle: "AI Assistant",
        assistantPageDescription: "Get help planning and organizing your work.",
        assistantReady: "Ready to help",
        assistantWelcome: "Hello! I can help with planning, tasks and organizing your day.",
        assistantPlaceholder: "Write your message...",
        assistantDisclaimer: "Basic responses are provided locally. Online AI requires an API connection.",
        settingsTitle: "Personal settings",
        settingsDescription: "Customize the appearance and behavior of your workspace.",
        languageSetting: "App language",
        languageDescription: "Choose Persian or English.",
        calendarSetting: "Calendar",
        calendarDescription: "Choose your preferred calendar.",
        jalaliCalendar: "Jalali",
        gregorianCalendar: "Gregorian",
        themeSetting: "App theme",
        themeDescription: "Choose dark or light mode.",
        darkTheme: "Dark",
        lightTheme: "Light",
        notificationsSetting: "Notifications",
        notificationsDescription: "Allow browser notifications for task reminders.",
        enableNotifications: "Enable notifications",
        musicSetting: "Background music",
        musicDescription: "Choose and control your music.",
        openMusic: "Open music player",
        saveSettings: "Save settings",
        musicPlayer: "Music player",
        chooseAudio: "Choose an audio file",
        play: "Play",
        pause: "Pause",
        stop: "Stop",
        volume: "Volume",
        footerText: "Made for a better-organized life",
        delete: "Delete",
        taskSaved: "Task saved successfully.",
        taskError: "Could not save the task.",
        fileUploaded: "File uploaded successfully.",
        fileError: "Could not upload the file.",
        entrySaved: "Journal entry saved.",
        entryError: "Could not save the entry.",
        settingsSaved: "Settings saved.",
        settingsError: "Could not save settings.",
        noDate: "No date",
        noTitle: "Untitled",
        noContent: "No description",
        confirmDelete: "Are you sure you want to delete this item?",
        notificationDenied: "Browser notification permission was not granted.",
        notificationEnabled: "Notifications enabled.",
        musicNotSelected: "Choose an audio file first.",
        musicPlaying: "Music is playing.",
        musicStopped: "Music stopped.",
        breathingIn: "Breathe in",
        breathingOut: "Breathe out",
        breathingDone: "Done",
        sendError: "Could not send your message.",
        assistantThinking: "Thinking...",
        taskDeleted: "Task deleted.",
        fileDeleted: "File deleted.",
        entryDeleted: "Entry deleted.",
        today: "Today",
        tomorrow: "Tomorrow",
        unknown: "Unknown"
    }
};

let appState = {
    language: "fa",
    calendar: "jalali",
    theme: "dark",
    tasks: [],
    files: [],
    journal: [],
    stats: {},
    musicUrl: null,
    breathingTimer: null
};

function t(key) {
    return translations[appState.language]?.[key] || translations.fa[key] || key;
}

function showMessage(elementId, message, type = "") {
    const element = $(elementId);
    if (!element) return;

    element.textContent = message;
    element.className = "form-message" + (type ? " " + type : "");
}

async function request(url, options = {}) {
    const response = await fetch(url, options);

    if (!response.ok) {
        let detail = "";
        try {
            const data = await response.json();
            detail = data.detail || data.message || "";
        } catch (_) {}

        throw new Error(detail || `HTTP ${response.status}`);
    }

    if (response.status === 204) return null;

    const type = response.headers.get("content-type") || "";
    if (type.includes("application/json")) {
        return response.json();
    }

    return response.text();
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function formatDate(value) {
    if (!value) return t("noDate");

    const date = new Date(value + (String(value).length === 10 ? "T12:00:00" : ""));
    if (Number.isNaN(date.getTime())) return escapeHTML(value);

    const locale = appState.calendar === "jalali"
        ? (appState.language === "fa" ? "fa-IR-u-ca-persian" : "en-US-u-ca-persian")
        : (appState.language === "fa" ? "fa-IR" : "en-GB");

    return new Intl.DateTimeFormat(locale, {
        year: "numeric",
        month: "short",
        day: "numeric"
    }).format(date);
}

function getTodayISO() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

/* Jalali conversion helpers */

function jalaliToGregorian(jy, jm, jd) {
    jy += 1595;

    let days = -355668 + (365 * jy)
        + Math.floor(jy / 33) * 8
        + Math.floor(((jy % 33) + 3) / 4)
        + jd;

    if (jm < 7) {
        days += (jm - 1) * 31;
    } else {
        days += ((jm - 7) * 30) + 186;
    }

    let gy = 400 * Math.floor(days / 146097);
    days %= 146097;

    if (days > 36524) {
        gy += 100 * Math.floor(--days / 36524);
        days %= 36524;
        if (days >= 365) days++;
    }

    gy += 4 * Math.floor(days / 1461);
    days %= 1461;

    if (days > 365) {
        gy += Math.floor((days - 1) / 365);
        days = (days - 1) % 365;
    }

    let gd = days + 1;
    const leap = (gy % 4 === 0 && gy % 100 !== 0) || gy % 400 === 0;
    const monthDays = [
        0, 31, leap ? 29 : 28, 31, 30, 31, 30,
        31, 31, 30, 31, 30, 31
    ];

    let gm = 1;
    while (gm <= 12 && gd > monthDays[gm]) {
        gd -= monthDays[gm];
        gm++;
    }

    return {
        gy,
        gm,
        gd
    };
}

function normalizeTaskDate(input) {
    if (!input) return "";

    const value = input.trim().replace(/-/g, "/");
    const parts = value.split("/").map(Number);

    if (parts.length !== 3 || parts.some(Number.isNaN)) {
        throw new Error(appState.language === "fa"
            ? "تاریخ را به شکل 1405/10/07 یا 2026/12/28 وارد کن."
            : "Enter the date as 1405/10/07 or 2026/12/28.");
    }

    let [year, month, day] = parts;

    if (year < 1000) {
        if (month < 1 || month > 12 || day < 1 || day > 31) {
            throw new Error(appState.language === "fa"
                ? "تاریخ شمسی معتبر نیست."
                : "Invalid Jalali date.");
        }

        const result = jalaliToGregorian(year, month, day);
        return `${result.gy}-${String(result.gm).padStart(2, "0")}-${String(result.gd).padStart(2, "0")}`;
    }

    const date = new Date(year, month - 1, day, 12);
    if (
        month < 1 || month > 12 ||
        day < 1 ||
        date.getFullYear() !== year ||
        date.getMonth() !== month - 1 ||
        date.getDate() !== day
    ) {
        throw new Error(appState.language === "fa"
            ? "تاریخ میلادی معتبر نیست."
            : "Invalid Gregorian date.");
    }

    return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}
/* ==============================
   Part 2: Language, settings, navigation
================================ */

function applyLanguage() {
    const lang = appState.language;

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
    document.body.setAttribute("dir", lang);

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;
        if (translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        const key = element.dataset.i18nPlaceholder;
        if (translations[lang][key]) {
            element.placeholder = translations[lang][key];
        }
    });

    document.title = lang === "fa"
        ? "LifeOS | فضای مدیریت شخصی"
        : "LifeOS | Personal Workspace";

    const activePage = document.querySelector(".page-section.active");
    if (activePage) {
        const pageId = activePage.id.replace("page-", "");
        const nav = document.querySelector(`.nav-item[data-page="${pageId}"]`);
        if (nav) {
            $("pageTitle").textContent = nav.querySelector("[data-i18n]")?.textContent || "";
        }
    }

    renderTasks();
    renderDashboardTasks();
    renderPlanner();
    renderFiles();
    renderJournal();
    renderAnalytics();
    updateDate();
}

function updateDate() {
    const element = $("currentDate");
    if (!element) return;

    const locale = appState.calendar === "jalali"
        ? (appState.language === "fa" ? "fa-IR-u-ca-persian" : "en-US-u-ca-persian")
        : (appState.language === "fa" ? "fa-IR" : "en-GB");

    element.textContent = new Intl.DateTimeFormat(locale, {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    }).format(new Date());
}

function applyTheme() {
    document.body.classList.toggle("light-theme", appState.theme === "light");

    if ($("themeSetting")) {
        $("themeSetting").value = appState.theme;
    }
}

function showPage(pageName) {
    document.querySelectorAll(".page-section").forEach(section => {
        section.classList.toggle("active", section.id === `page-${pageName}`);
    });

    document.querySelectorAll(".nav-item").forEach(button => {
        button.classList.toggle("active", button.dataset.page === pageName);
    });

    const activeButton = document.querySelector(`.nav-item[data-page="${pageName}"]`);
    if (activeButton && $("pageTitle")) {
        $("pageTitle").textContent =
            activeButton.querySelector("[data-i18n]")?.textContent || "";
    }

    if (pageName === "analytics") {
        loadStats();
    }

    if (pageName === "assistant") {
        $("assistantInput")?.focus();
    }

    $("sidebar")?.classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function setupNavigation() {
    document.querySelectorAll(".nav-item").forEach(button => {
        button.addEventListener("click", () => {
            showPage(button.dataset.page);
        });
    });

    document.querySelectorAll("[data-go]").forEach(button => {
        button.addEventListener("click", () => {
            showPage(button.dataset.go);
        });
    });

    $("menuButton")?.addEventListener("click", () => {
        $("sidebar")?.classList.toggle("open");
    });

    $("quickAssistant")?.addEventListener("click", () => {
        showPage("assistant");
    });

    $("quickAddTask")?.addEventListener("click", () => {
        showPage("tasks");
        $("taskTitle")?.focus();
    });

    $("themeToggle")?.addEventListener("click", () => {
        appState.theme = appState.theme === "dark" ? "light" : "dark";
        applyTheme();

        if ($("themeSetting")) {
            $("themeSetting").value = appState.theme;
        }

        saveSettings();
    });
}

async function loadSettings() {
    try {
        const data = await request(API.settings);

        if (data && typeof data === "object") {
            appState.language = data.language === "en" ? "en" : "fa";
            appState.calendar = data.calendar === "gregorian" ? "gregorian" : "jalali";
            appState.theme = data.theme === "light" ? "light" : "dark";
        }
    } catch (error) {
        console.warn("Settings could not be loaded:", error);
    }

    if ($("languageSetting")) $("languageSetting").value = appState.language;
    if ($("calendarSetting")) $("calendarSetting").value = appState.calendar;
    if ($("themeSetting")) $("themeSetting").value = appState.theme;

    applyLanguage();
    applyTheme();
}

async function saveSettings() {
    const payload = {
        language: $("languageSetting")?.value || appState.language,
        calendar: $("calendarSetting")?.value || appState.calendar,
        theme: $("themeSetting")?.value || appState.theme
    };

    try {
        await request(API.settings, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        appState.language = payload.language;
        appState.calendar = payload.calendar;
        appState.theme = payload.theme;

        applyLanguage();
        applyTheme();

        showMessage("settingsMessage", t("settingsSaved"), "success");
    } catch (error) {
        console.error(error);
        showMessage("settingsMessage", t("settingsError"), "error");
    }
}

function setupSettings() {
    $("languageSetting")?.addEventListener("change", event => {
        appState.language = event.target.value;
        applyLanguage();
    });

    $("calendarSetting")?.addEventListener("change", event => {
        appState.calendar = event.target.value;
        updateDate();
        renderTasks();
        renderDashboardTasks();
        renderPlanner();
    });

    $("themeSetting")?.addEventListener("change", event => {
        appState.theme = event.target.value;
        applyTheme();
    });

    $("saveSettings")?.addEventListener("click", saveSettings);
}
/* ==============================
   Part 3: Tasks, planner, analytics
================================ */

async function loadTasks() {
    try {
        const data = await request(API.tasks);
        appState.tasks = Array.isArray(data)
            ? data
            : (data.tasks || []);
    } catch (error) {
        console.error("Tasks:", error);
        appState.tasks = [];
    }

    renderTasks();
    renderDashboardTasks();
    renderPlanner();
    renderAnalytics();
}

function taskDate(task) {
    return task.date || task.due_date || "";
}

function taskTitle(task) {
    return task.title || task.name || t("noTitle");
}

function taskCompleted(task) {
    return Boolean(task.completed);
}

function taskPriority(task) {
    return Number(task.priority || 3);
}

function priorityLabel(priority) {
    const keys = {
        1: "priorityLow",
        2: "priorityNormal",
        3: "priorityMedium",
        4: "priorityHigh",
        5: "priorityUrgent"
    };

    return t(keys[priority] || "priorityMedium");
}

function taskHTML(task) {
    const id = Number(task.id);
    const completed = taskCompleted(task);
    const date = taskDate(task);
    const priority = taskPriority(task);

    return `
        <article class="task-item ${completed ? "completed" : ""}">
            <input
                class="task-check"
                type="checkbox"
                data-task-toggle="${id}"
                ${completed ? "checked" : ""}
                aria-label="${escapeHTML(taskTitle(task))}"
            >

            <div class="task-main">
                <div class="task-title">${escapeHTML(taskTitle(task))}</div>
                <div class="task-meta">${escapeHTML(formatDate(date))}</div>
            </div>

            <span class="task-priority">${escapeHTML(priorityLabel(priority))}</span>

            <button
                type="button"
                class="task-delete"
                data-task-delete="${id}"
                aria-label="${t("delete")}"
            >×</button>
        </article>
    `;
}

function renderTasks() {
    const container = $("tasksList");
    if (!container) return;

    const filter = $("taskFilter")?.value || "all";

    let tasks = [...appState.tasks];

    if (filter === "pending") {
        tasks = tasks.filter(task => !taskCompleted(task));
    } else if (filter === "completed") {
        tasks = tasks.filter(task => taskCompleted(task));
    }

    tasks.sort((a, b) => {
        return taskPriority(b) - taskPriority(a);
    });

    container.innerHTML = tasks.length
        ? tasks.map(taskHTML).join("")
        : `<div class="empty-state">${t("noTasks")}</div>`;

    updateTaskCounters();
}

function renderDashboardTasks() {
    const container = $("dashboardTasks");
    if (!container) return;

    const today = getTodayISO();

    const tasks = appState.tasks
        .filter(task => !taskCompleted(task))
        .sort((a, b) => {
            const da = taskDate(a) || "9999-99-99";
            const db = taskDate(b) || "9999-99-99";
            return da.localeCompare(db);
        })
        .slice(0, 6);

    container.innerHTML = tasks.length
        ? tasks.map(taskHTML).join("")
        : `<div class="empty-state">${t("noTasks")}</div>`;
}

function updateTaskCounters() {
    const total = appState.tasks.length;
    const completed = appState.tasks.filter(taskCompleted).length;
    const pending = total - completed;
    const rate = total ? Math.round((completed / total) * 100) : 0;

    const values = {
        totalTasks: total,
        completedTasks: completed,
        pendingTasks: pending,
        completionRate: `${rate}%`,
        progressNumber: `${rate}%`,
        analyticsTotal: total,
        analyticsCompleted: completed,
        analyticsPending: pending,
        analyticsRate: `${rate}%`
    };

    Object.entries(values).forEach(([id, value]) => {
        const element = $(id);
        if (element) element.textContent = value;
    });

    const circle = $("progressCircle");
    if (circle) {
        circle.style.background =
            `conic-gradient(var(--accent) ${rate}%, var(--card-hover) ${rate}%)`;
    }
}

async function addTask(event) {
    event.preventDefault();

    const title = $("taskTitle")?.value.trim();
    const rawDate = $("taskDate")?.value.trim();
    const priority = Number($("taskPriority")?.value || 3);

    if (!title) return;

    let date = "";

    try {
        date = normalizeTaskDate(rawDate);
    } catch (error) {
        showMessage("taskFormMessage", error.message, "error");
        return;
    }

    const payload = {
        title,
        date,
        priority,
        completed: false
    };

    try {
        await request(API.tasks, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        $("taskForm")?.reset();

        if ($("taskPriority")) {
            $("taskPriority").value = "3";
        }

        showMessage("taskFormMessage", t("taskSaved"), "success");
        await loadTasks();
    } catch (error) {
        console.error(error);
        showMessage("taskFormMessage", t("taskError") + " " + error.message, "error");
    }
}

async function toggleTask(id, completed) {
    try {
        await request(`${API.tasks}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ completed })
        });

        await loadTasks();
    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}

async function deleteTask(id) {
    if (!confirm(t("confirmDelete"))) return;

    try {
        await request(`${API.tasks}/${id}`, {
            method: "DELETE"
        });

        await loadTasks();
    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}

function renderPlanner() {
    const container = $("plannerList");
    if (!container) return;

    const datedTasks = appState.tasks
        .filter(task => taskDate(task))
        .sort((a, b) => taskDate(a).localeCompare(taskDate(b)));

    if (!datedTasks.length) {
        container.innerHTML =
            `<div class="empty-state">${t("plannerEmpty")}</div>`;
        return;
    }

    const groups = {};

    datedTasks.forEach(task => {
        const date = taskDate(task);
        if (!groups[date]) groups[date] = [];
        groups[date].push(task);
    });

    container.innerHTML = Object.entries(groups).map(([date, tasks]) => `
        <div class="planner-day">
            <h4>${escapeHTML(formatDate(date))}</h4>
            ${tasks.map(task => `
                <p>
                    ${taskCompleted(task) ? "✓" : "○"}
                    ${escapeHTML(taskTitle(task))}
                </p>
            `).join("")}
        </div>
    `).join("");
}

function renderAnalytics() {
    updateTaskCounters();

    const container = $("analyticsBars");
    if (!container) return;

    const total = appState.tasks.length;
    const completed = appState.tasks.filter(taskCompleted).length;
    const pending = total - completed;

    const items = [
        { label: t("totalTasks"), value: total },
        { label: t("completedTasks"), value: completed },
        { label: t("pendingTasks"), value: pending }
    ];

    const max = Math.max(total, 1);

    container.innerHTML = items.map(item => {
        const percent = Math.round((item.value / max) * 100);

        return `
            <div class="analytics-row">
                <span>${escapeHTML(item.label)}</span>
                <div class="analytics-track">
                    <div class="analytics-fill" style="width:${percent}%"></div>
                </div>
                <strong>${item.value}</strong>
            </div>
        `;
    }).join("");
}

async function loadStats() {
    try {
        appState.stats = await request(API.stats) || {};
    } catch (error) {
        console.warn("Statistics unavailable:", error);
    }

    renderAnalytics();
}

function setupTasks() {
    $("taskForm")?.addEventListener("submit", addTask);

    $("taskFilter")?.addEventListener("change", renderTasks);

    document.addEventListener("change", event => {
        const toggle = event.target.closest("[data-task-toggle]");
        if (!toggle) return;

        toggleTask(Number(toggle.dataset.taskToggle), toggle.checked);
    });

    document.addEventListener("click", event => {
        const remove = event.target.closest("[data-task-delete]");
        if (!remove) return;

        deleteTask(Number(remove.dataset.taskDelete));
    });
}
/* ==============================
   Part 4: Files, Journal, Assistant,
   Music, Breathing and Initialization
================================ */

/* ---------- FILES ---------- */

async function loadFiles() {
    try {
        const data = await request(API.files);
        appState.files = Array.isArray(data)
            ? data
            : (data.files || []);
    } catch (error) {
        console.error("Files:", error);
        appState.files = [];
    }

    renderFiles();
}

function renderFiles() {
    const container = $("filesList");
    if (!container) return;

    if (!appState.files.length) {
        container.innerHTML =
            `<div class="empty-state">${t("noFiles")}</div>`;
        return;
    }

    container.innerHTML = appState.files.map(file => {
        const id = Number(file.id);
        const name = file.filename || file.name || "File";
        const url = file.url || `/uploads/${encodeURIComponent(name)}`;

        return `
            <div class="file-item">
                <a href="${escapeHTML(url)}" target="_blank" rel="noopener">
                    <span>📄</span>
                    ${escapeHTML(name)}
                </a>
                <button
                    type="button"
                    class="task-delete"
                    data-file-delete="${id}"
                    aria-label="${t("delete")}"
                >×</button>
            </div>
        `;
    }).join("");
}

async function uploadFiles(event) {
    event.preventDefault();

    const input = $("fileInput");
    const files = input?.files;

    if (!files || !files.length) {
        showMessage("uploadMessage", t("selectFile"), "error");
        return;
    }

    const formData = new FormData();

    for (const file of files) {
        formData.append("files", file);
    }

    try {
        await request(API.files, {
            method: "POST",
            body: formData
        });

        input.value = "";
        showMessage("uploadMessage", t("uploadSuccess"), "success");
        await loadFiles();
    } catch (error) {
        console.error(error);
        showMessage("uploadMessage", error.message, "error");
    }
}

async function deleteFile(id) {
    if (!confirm(t("confirmDelete"))) return;

    try {
        await request(`${API.files}/${id}`, {
            method: "DELETE"
        });

        await loadFiles();
    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}

function setupFiles() {
    $("uploadForm")?.addEventListener("submit", uploadFiles);

    document.addEventListener("click", event => {
        const button = event.target.closest("[data-file-delete]");
        if (!button) return;

        deleteFile(Number(button.dataset.fileDelete));
    });
}


/* ---------- JOURNAL ---------- */

async function loadJournal() {
    try {
        const data = await request(API.journal);

        appState.journal = Array.isArray(data)
            ? data
            : (data.entries || data.journal || []);
    } catch (error) {
        console.error("Journal:", error);
        appState.journal = [];
    }

    renderJournal();
}

function renderJournal() {
    const container = $("journalList");
    if (!container) return;

    if (!appState.journal.length) {
        container.innerHTML =
            `<div class="empty-state">${t("noJournal")}</div>`;
        return;
    }

    container.innerHTML = appState.journal.map(entry => {
        const id = Number(entry.id);
        const title = entry.title || t("journalEntry");
        const content = entry.content || "";
        const mood = entry.mood || "";
        const date = entry.created_at || entry.date || "";

        return `
            <article class="journal-entry">
                <div class="journal-entry-header">
                    <h4>${escapeHTML(title)}</h4>
                    <button
                        type="button"
                        class="task-delete"
                        data-journal-delete="${id}"
                        aria-label="${t("delete")}"
                    >×</button>
                </div>
                <small>${escapeHTML(mood)} ${escapeHTML(date)}</small>
                <p>${escapeHTML(content)}</p>
            </article>
        `;
    }).join("");
}

async function addJournalEntry(event) {
    event.preventDefault();

    const title = $("journalTitle")?.value.trim();
    const mood = $("journalMood")?.value || "";
    const content = $("journalContent")?.value.trim();

    if (!title && !content) {
        showMessage("journalMessage", t("journalEmpty"), "error");
        return;
    }

    try {
        await request(API.journal, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, mood, content })
        });

        $("journalForm")?.reset();
        showMessage("journalMessage", t("journalSaved"), "success");
        await loadJournal();
    } catch (error) {
        console.error(error);
        showMessage("journalMessage", error.message, "error");
    }
}

async function deleteJournalEntry(id) {
    if (!confirm(t("confirmDelete"))) return;

    try {
        await request(`${API.journal}/${id}`, {
            method: "DELETE"
        });

        await loadJournal();
    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}

function setupJournal() {
    $("journalForm")?.addEventListener("submit", addJournalEntry);

    document.addEventListener("click", event => {
        const button = event.target.closest("[data-journal-delete]");
        if (!button) return;

        deleteJournalEntry(Number(button.dataset.journalDelete));
    });
}


/* ---------- ASSISTANT ---------- */

function addChatMessage(message, type = "assistant") {
    const container = $("chatMessages");
    if (!container) return;

    const bubble = document.createElement("div");
    bubble.className = `chat-message ${type}`;
    bubble.textContent = message;

    container.appendChild(bubble);
    container.scrollTop = container.scrollHeight;
}

async function sendAssistantMessage(event) {
    event.preventDefault();

    const input = $("assistantInput");
    const message = input?.value.trim();

    if (!message) return;

    addChatMessage(message, "user");
    input.value = "";

    const submitButton = $("assistantForm")?.querySelector(
        'button[type="submit"]'
    );

    if (submitButton) submitButton.disabled = true;

    try {
        const data = await request(API.assistant, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message })
        });

        const reply = data.reply || data.response || data.message;

        addChatMessage(
            reply || t("assistantUnavailable"),
            "assistant"
        );
    } catch (error) {
        console.error(error);
        addChatMessage(t("assistantError"), "assistant");
    } finally {
        if (submitButton) submitButton.disabled = false;
        input?.focus();
    }
}

function setupAssistant() {
    $("assistantForm")?.addEventListener(
        "submit",
        sendAssistantMessage
    );

    $("quickAssistant")?.addEventListener("click", () => {
        showPage("assistant");
        $("assistantInput")?.focus();
    });
}


/* ---------- MUSIC PLAYER ---------- */

let currentMusicObjectURL = null;

function setupMusic() {
    const audio = $("backgroundAudio");
    const fileInput = $("musicFile");

    if (!audio) return;

    $("musicToggle")?.addEventListener("change", event => {
        const enabled = event.target.checked;

        if (enabled && audio.src) {
            audio.play().catch(() => {
                showMessage("musicMessage", t("musicPlayError"), "error");
            });
        } else {
            audio.pause();
        }
    });

    fileInput?.addEventListener("change", () => {
        const file = fileInput.files?.[0];
        if (!file) return;

        if (currentMusicObjectURL) {
            URL.revokeObjectURL(currentMusicObjectURL);
        }

        currentMusicObjectURL = URL.createObjectURL(file);
        audio.src = currentMusicObjectURL;
        audio.load();

        showMessage("musicMessage", t("musicLoaded"), "success");
    });

    $("musicPlay")?.addEventListener("click", async () => {
        if (!audio.src) {
            showMessage("musicMessage", t("selectMusic"), "error");
            return;
        }

        try {
            await audio.play();
            showMessage("musicMessage", t("musicPlaying"), "success");
        } catch (error) {
            showMessage("musicMessage", t("musicPlayError"), "error");
        }
    });

    $("musicPause")?.addEventListener("click", () => {
        audio.pause();
    });

    $("musicStop")?.addEventListener("click", () => {
        audio.pause();
        audio.currentTime = 0;
    });

    $("musicVolume")?.addEventListener("input", event => {
        audio.volume = Number(event.target.value);
    });

    $("closeMusic")?.addEventListener("click", () => {
        $("musicPanel")?.classList.remove("active");
    });
}


/* ---------- BREATHING EXERCISE ---------- */

function setupBreathing() {
    const button = $("breathingButton");
    const circle = $("breathingCircle");
    const label = $("breathingText");

    if (!button || !circle || !label) return;

    let running = false;
    let timer = null;
    let phase = 0;

    const phases = [
        { text: "Breathe in", duration: 4000, className: "inhale" },
        { text: "Hold", duration: 4000, className: "hold" },
        { text: "Breathe out", duration: 6000, className: "exhale" },
        { text: "Rest", duration: 2000, className: "rest" }
    ];

    function nextPhase() {
        if (!running) return;

        const current = phases[phase];

        label.textContent = appState.language === "fa"
            ? ["دم", "نگه دار", "بازدم", "استراحت"][phase]
            : current.text;

        circle.className = `breathing-circle ${current.className}`;

        timer = setTimeout(() => {
            phase = (phase + 1) % phases.length;
            nextPhase();
        }, current.duration);
    }

    button.addEventListener("click", () => {
        if (running) {
            running = false;
            clearTimeout(timer);
            phase = 0;
            circle.className = "breathing-circle";
            label.textContent = t("breathingReady");
            button.textContent = t("startBreathing");
        } else {
            running = true;
            button.textContent = t("stopBreathing");
            nextPhase();
        }
    });
}


/* ---------- NOTIFICATIONS ---------- */

function setupNotifications() {
    $("notificationButton")?.addEventListener("click", async () => {
        if (!("Notification" in window)) {
            showMessage("settingsMessage", t("notificationsUnsupported"), "error");
            return;
        }

        try {
            const permission = await Notification.requestPermission();

            if (permission === "granted") {
                new Notification("LifeOS", {
                    body: t("notificationsEnabled")
                });

                showMessage("settingsMessage", t("notificationsEnabled"), "success");
            } else {
                showMessage("settingsMessage", t("notificationsDenied"), "error");
            }
        } catch (error) {
            console.error(error);
            showMessage("settingsMessage", t("notificationsError"), "error");
        }
    });
}


/* ---------- NAVIGATION AND QUICK ACTIONS ---------- */

function setupQuickActions() {
    $("quickAddTask")?.addEventListener("click", () => {
        showPage("tasks");
        $("taskTitle")?.focus();
    });

    document.querySelectorAll("[data-go]").forEach(button => {
        button.addEventListener("click", () => {
            showPage(button.dataset.go);
        });
    });

    $("menuButton")?.addEventListener("click", () => {
        $("sidebar")?.classList.toggle("open");
    });

    $("themeToggle")?.addEventListener("click", () => {
        const nextTheme = appState.theme === "dark" ? "light" : "dark";
        appState.theme = nextTheme;
        applyTheme();
        saveSettings();
    });
}


/* ---------- INITIALIZATION ---------- */

async function initialize() {
    setupNavigation();
    setupSettings();
    setupTasks();
    setupFiles();
    setupJournal();
    setupAssistant();
    setupMusic();
    setupBreathing();
    setupNotifications();
    setupQuickActions();

    updateDate();

    await loadSettings();

    await Promise.all([
        loadTasks(),
        loadFiles(),
        loadJournal(),
        loadStats()
    ]);

    renderTasks();
    renderDashboardTasks();
    renderPlanner();
    renderAnalytics();

    console.log("LifeOS initialized successfully.");
}

document.addEventListener("DOMContentLoaded", initialize);