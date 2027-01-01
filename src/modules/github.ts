import {createIcons, Star, GitFork, Tag, Code, Scale, Eye, ArrowUpRight} from 'lucide';
import type { GithubRepo, GithubRelease, GithubInfo } from '../types';


async function loadGithubInfo(owner: string, repo: string): Promise<GithubInfo | undefined> {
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


async function updateGithubInfo(softwarePanels: NodeListOf<HTMLElement>): Promise<void> {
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


export function initGithub(): void {
    const softwarePanels = document.querySelectorAll<HTMLElement>(
        ".software__panel[data-owner][data-repo]"
    );

    if (softwarePanels.length === 0) {
        return;
    }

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

    void updateGithubInfo(softwarePanels);
}