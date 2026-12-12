const rotators = document.querySelectorAll('.rotator');

Array.from(rotators).forEach((rotator) => {
    const cases = rotator.querySelectorAll('.rotator__case');

    let activeCase = rotator.querySelector('.rotator__case_active');
    let activeIndex = Array.from(cases).indexOf(activeCase);

    function rotate() {
        let speed = Number(activeCase.dataset.speed);

        setTimeout(() => {
            activeCase.classList.remove('rotator__case_active');

            activeIndex = (activeIndex + 1) % cases.length;
            activeCase = cases[activeIndex];

            activeCase.classList.add('rotator__case_active');
            activeCase.style.color = activeCase.dataset.color;

            rotate();
        }, speed);
    }

    activeCase.style.color = activeCase.dataset.color;
    rotate();
});