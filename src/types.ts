export interface Game {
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
export interface GithubRepo {
    stargazers_count: number;
    forks_count: number;
    language: string | null;
    license: {
        name: string;
    } | null;
    html_url: string
}

export interface GithubRelease {
    tag_name: string;
}

export interface GithubInfo{
    stars: number;
    forks: number;
    language: string;
    license: string;
    url: string;
    version: string;
}