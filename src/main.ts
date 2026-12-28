import {createIcons, Star, GitFork, Tag, Code, Scale, Eye, ArrowUpRight} from 'lucide';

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

// Github repository informations
interface GithubRepo {
    stargazers_count: number;
    forks_count: number;
    language: string | null;
    license: {
        name: string;
    } | null;
    html_url: string
}

interface GithubRelease {
    tag_name: string;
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


// Get github repo info
createIcons({
    icons: {
        Star,
        GitFork,
        Tag,
        Code,
        Scale,
        Eye,
        ArrowUpRight
    }
});


async function loadGithubInfo(owner: string, repo: string) {
    try {
        const respose: Response = await fetch(
            `https://api.github.com/repos/${owner}/${repo}`
        );

        if (!respose.ok) {
            const errorData = await respose.json();

            console.error("GitHub API Error:", {
                status: respose.status,
                message: errorData.message,
                remaining: respose.headers.get("x-ratelimit-remaining"),
                reset: respose.headers.get("x-ratelimit-reset")
            });

            throw new Error(errorData.message);
        }

        const repoData: GithubRepo = await respose.json();
        
        const releaseResponse: Response = await fetch(
            `https://api.github.com/repos/${owner}/${repo}/releases/latest`
        );

        let version: string = "No release";
        if (releaseResponse.ok) {
            const release: GithubRelease = await releaseResponse.json();
            version = release.tag_name;
        }

        return {
            stars: repoData.stargazers_count ?? 0,
            forks: repoData.forks_count ?? 0,
            language: repoData.language ?? "Unknown",
            license: repoData.license?.name ?? "Unknown",
            url: repoData.html_url,
            version
        };
    }
    catch (error) {
        console.error(error);
        return;
    }
}


function updateStat(panel: HTMLElement, stat: string, value: string | number): void {
    const container = panel.querySelector<HTMLElement>(
        `[data-stat-container="${stat}"]`
    );

    const element = panel.querySelector<HTMLElement>(
        `[data-stat="${stat}"]`
    );

    if (!element) {
        return;
    }

    element.textContent = String(value);
    
    if (container) {
        const shouldHide: boolean = value === 0 || value === "No release" || value === "Unknown"; 
        
        container.style.display = shouldHide ? "none" : "";
    }
}


async function updateGithubInfo() {
    const softwarePanels = document.querySelectorAll<HTMLElement>(
        ".software__panel[data-owner][data-repo]"
    );

    for (const panel of softwarePanels){
        const owner: string = panel.dataset.owner!;
        const repo: string = panel.dataset.repo!;
        
        const data = await loadGithubInfo(owner, repo);
        
        if (!data) {
            continue;
        }

        updateStat(panel, "stars", data.stars);
        updateStat(panel, "forks", data.forks);
        updateStat(panel, "version", data.version);
        updateStat(panel, "license", data.license);
        updateStat(panel, "language", data.language);
        
        const githubLink = panel.querySelector<HTMLAnchorElement>(
            `[data-stat="url"]`
        );

        if (githubLink) {
            githubLink.href = String(data.url);
        }
    }
}


updateGithubInfo();