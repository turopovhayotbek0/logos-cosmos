// menu_toggle

const nav_toggle = document.querySelector('.nav_toggle')
const nav = document.querySelector('.nav')

nav_toggle.addEventListener('click', () => {
    nav_toggle.classList.toggle('active')
    nav.classList.toggle('active')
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