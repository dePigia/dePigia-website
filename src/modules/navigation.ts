export function initNavigation(): void {
    const hamburger: Element | null = document.querySelector('.hamburger');

    hamburger?.addEventListener("click", function() {
        document.body.classList.toggle('open');
    });
}