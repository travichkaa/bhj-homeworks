const tooltips = document.querySelectorAll('.has-tooltip');

tooltips.forEach((tooltip) => {
    const title = tooltip.getAttribute('title');
    const div = document.createElement('div');
    div.textContent = title;
    div.classList.add('tooltip');
    document.body.append(div);

    tooltip.addEventListener('click', (event) => {
        event.preventDefault();

        const tooltipActive = document.querySelector('.tooltip_active');

        if (tooltipActive) {
            if (tooltipActive === div) {
                tooltipActive.classList.remove('tooltip_active');
                return;
            }
            tooltipActive.classList.remove('tooltip_active');
        }

        div.classList.add('tooltip_active');

        const position = tooltip.getAttribute('data-position');
        const place = tooltip.getBoundingClientRect();

        if (position === 'top') {
            div.style.left = `${place.left}px`;
            const top = place.top - div.offsetHeight;
            div.style.top = `${top}px`;
        } else if (position === 'right') {
            div.style.left = `${place.right}px`;
            div.style.top = `${place.top}px`;
        } else if (position === 'left') {
            const left = place.left - div.offsetWidth;
            div.style.left = `${left}px`;
            div.style.top = `${place.top}px`;
        } else {
            div.style.left = `${place.left}px`;
            div.style.top = `${place.bottom}px`;
        }
    });
});