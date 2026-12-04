const container = document.getElementById('tabs1');
const tabs = container.querySelectorAll('.tab');
const tabsContent = container.querySelectorAll('.tab__content');

tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
        tabs.forEach((tab) => {
            tab.classList.remove('tab_active');
        });

        tabsContent.forEach((tabContent) => {
            tabContent.classList.remove('tab__content_active');
        });


        tab.classList.add('tab_active');
        
        const index = Array.from(tabs).indexOf(tab);
        tabsContent[index].classList.add('tab__content_active');
    });
});