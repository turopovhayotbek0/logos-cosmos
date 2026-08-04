// dark_mode - light_mode

let darkmode = localStorage.getItem('darkmode')
const theme_switch = document.getElementById('theme_switch')

const enable_darkmode = () => {
    document.body.classList.add('darkmode')
    localStorage.setItem('darkmode', 'active')
}

const disable_darkmode = () => {
    document.body.classList.remove('darkmode')
    localStorage.setItem('darkmode', null)
}

if (darkmode === "active") enable_darkmode()

theme_switch.addEventListener("click", () => {
    darkmode = localStorage.getItem('darkmode')
    darkmode !== "active" ? enable_darkmode() : disable_darkmode()
})

// menu_toggle

const nav_toggle = document.querySelector('.nav_toggle')
const nav = document.querySelector('.nav')

nav_toggle.addEventListener('click', () => {
    nav_toggle.classList.toggle('active')
    nav.classList.toggle('active')
})

const navLinks = document.querySelectorAll('.nav a')

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav_toggle.classList.remove('active')
        nav.classList.remove('active')
    })
})


// filters

const filterButtons = document.querySelectorAll('.filter_btn');
const cards = document.querySelectorAll('.card');

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // active klassni almashtirish
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.dataset.filter; // masalan "fe"

        cards.forEach(card => {
            if (filterValue === 'todos' || card.dataset.category === filterValue) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

// lang dropdown
const langDropdown = document.querySelector('.lang_dropdown')
const langCurrent = document.querySelector('.lang_current')
const langLabel = document.querySelector('.lang_label')
const langOptions = document.querySelectorAll('.lang_options li')

// dropdownni ochish/yopish
langCurrent.addEventListener('click', (e) => {
    e.stopPropagation()
    langDropdown.classList.toggle('active')
})

// tashqariga bosilganda yopish
document.addEventListener('click', () => {
    langDropdown.classList.remove('active')
})

// til tanlanganda
langOptions.forEach(option => {
    option.addEventListener('click', () => {
        const lang = option.dataset.lang
        loadLanguage(lang)
        langDropdown.classList.remove('active')
    })
})

// i18n asosiy funksiya
const loadLanguage = async (lang) => {
    const res = await fetch(`./src/lang/${lang}.json`)
    const dict = await res.json()

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n')
        const value = key.split('.').reduce((obj, k) => obj?.[k], dict)
        if (value) el.textContent = value
    })

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder')
        const value = key.split('.').reduce((obj, k) => obj?.[k], dict)
        if (value) el.placeholder = value
    })

    // joriy til nomini tugmada ko'rsatish
    langLabel.textContent = lang.toUpperCase()

    // tanlangan til options ro'yxatida belgilash
    langOptions.forEach(opt => {
        opt.classList.toggle('selected', opt.dataset.lang === lang)
    })

    localStorage.setItem('lang', lang)
}

const savedLang = localStorage.getItem('lang') || 'uz'
loadLanguage(savedLang)