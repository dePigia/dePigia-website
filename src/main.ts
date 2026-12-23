const hamburger: Element | null = document.querySelector('.hamburger');

if (!hamburger) {
    throw new Error("Non esiste l'elemento hamburger");
}

hamburger.addEventListener("click", function() {
    document.body.classList.toggle('open');
});