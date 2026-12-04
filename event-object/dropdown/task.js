const values = document.querySelectorAll('.dropdown__value');

values.forEach((value) => {
    value.addEventListener('click', function() {
        const dropdown = value.closest('.dropdown');
        const list = dropdown.querySelector('.dropdown__list');
        list.classList.toggle('dropdown__list_active');
    });
});

const items = document.querySelectorAll('.dropdown__item');

items.forEach((item) => {
    item.addEventListener('click', function(event) {
        event.preventDefault();

        const dropdown = item.closest('.dropdown');
        const value = dropdown.querySelector('.dropdown__value');
        const list = dropdown.querySelector('.dropdown__list');

        value.textContent = item.textContent;
        list.classList.remove('dropdown__list_active');
    });
});