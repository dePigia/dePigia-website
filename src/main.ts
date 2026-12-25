interface Game {
    title: string;
    genre: string;
    description: string;
    image: string;
    date: string;
    team: string;
    role: string;
    tools: string;
    link: string
    gamejam?: string;
    gamejamname?: string;
}

// Hamburger menu
const hamburger: Element | null = document.querySelector('.hamburger');

// Games
const games: Record<string, Game> = {
    "steal-em-all": {
        title: "Steal Em All",
        genre: "Action Game",
        description: "Try to steal as many plants as possible from your neighbor each time without getting caught. But be careful. It will get harder and harder every day. Use your hearing to keep track of the farmer's position, don't overuse your stamina, and, above all, don't go over the time limit. Otherwise, you're in trouble.",
        image: "/images/games/steal_em_all_image.png",
        date: "14/08/26",
        team: "Solo",
        role: "Programming, Sound Design, Game Design",
        tools: "Godot, LibreSprite, jsfxr, Bosca Ceoil Blue",
        link: "https://pigia.itch.io/steal-em-all",
        gamejam: "https://itch.io/jam/lowrezjam-2026",
        gamejamname: "LOWREZJAM 2026"
    },
    "almost-normal-delivery": {
        title: "Almost Normal Delivery",
        genre: "Racing Game",
        description: "Welcome to the Mamazon family! Your mission is simple, deliver happiness to the neighborhood. But efficiency comes at a price. Every successful delivery triggers a new mechanical failure in your van. Can you handle heavy loads, crazy physics, and a broken GPS? Drive fast and adapt quickly, and if the timer hits zero, YOU ARE FIRED!",
        image: "/images/games/almost_normal_delivery_image.png",
        date: "08/01/26",
        team: "Solo",
        role: "Programming, Sound Design, Game Design",
        tools: "Godot, Goxel, jsfxr",
        link: "https://pigia.itch.io/almost-normal-delivery",
        gamejam: "https://itch.io/jam/beginners-jam-winter20256",
        gamejamname: "Beginners' Jam Winter2025/6"
    }
};

// Modal variables
const modal = document.querySelector<HTMLDialogElement>('#gameModal')
const modal_title = document.querySelector<HTMLHeadingElement>('#modalTitle')
const modal_genre = document.querySelector<HTMLParagraphElement>('#modalGenre')
const modal_description = document.querySelector<HTMLParagraphElement>('#modalDescription')
const modal_image = document.querySelector<HTMLImageElement>('#modalImage')
const modal_date = document.querySelector<HTMLParagraphElement>('#modalDate')
const modal_team = document.querySelector<HTMLParagraphElement>('#modalTeam')
const modal_role = document.querySelector<HTMLParagraphElement>('#modalRole')
const modal_tools = document.querySelector<HTMLParagraphElement>('#modalTools')
const modal_link = document.querySelector<HTMLAnchorElement>('#modalLink')
const modal_gj = document.querySelector<HTMLAnchorElement>('#modalGJ')
const modal_gj_text = document.querySelector<HTMLParagraphElement>('#modalGJText')

// Hamburger logic
if (!hamburger) {
    throw new Error("Non esiste l'elemento hamburger");
}

hamburger.addEventListener("click", function() {
    document.body.classList.toggle('open');
});

// Open modal
document.querySelectorAll<HTMLButtonElement>('.game__page').forEach(button => {
    button.addEventListener('click', () => {
        const gameId = button.dataset.game;
        const game = gameId ? games[gameId] : undefined;

        if (!game || !modal) {
            return;
        }

        modal_title!.textContent = game.title;
        modal_genre!.textContent = `Genre: ${game.genre}`;
        modal_description!.textContent = game.description;
        modal_date!.textContent = `Date: ${game.date}`;
        modal_team!.textContent = `Team: ${game.team}`;
        modal_role!.textContent = `Role: ${game.role}`;
        modal_tools!.textContent = `Tools: ${game.tools}`;

        if (game.gamejam && game.gamejamname) {
            modal_gj!.href = game.gamejam;
            modal_gj!.textContent = `${game.gamejamname}`;
            modal_gj!.style.display = "inline-block";
        }
        else {
            modal_gj!.style.display = "none";
            modal_gj_text!.style.display = "none";
        }

        modal_image!.src = game.image;
        modal_image!.alt = game.title;

        modal_link!.href = game.link;

        modal.showModal();
    });
});

// Close modal
modal?.addEventListener('click', (event) => {
    if (event.target == modal) {
        modal.close();
    }
})