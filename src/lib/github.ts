import fs from 'node:fs';
import path from 'node:path';

/**
 * Repository stats, fetched from the GitHub API when the site is built.
 * Results are kept on disk for an hour so the dev server doesn't use up the API's rate limit.
 */
export interface RepoStats {
	/** ISO date of the newest commit on the default branch. */
	updated: string;
	/** Commits on the default branch, all time. */
	commits: number;
	language: string | null;
}

const API = 'https://api.github.com';
const CACHE_FILE = path.join(process.cwd(), 'node_modules', '.cache', 'zain-build', 'github.json');
const CACHE_MS = 60 * 60 * 1000;

type Cache = Record<string, { fetchedAt: number; stats: RepoStats }>;

function readCache(): Cache {
	try {
		return JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8'));
	} catch {
		return {};
	}
}

function writeCache(cache: Cache) {
	try {
		fs.mkdirSync(path.dirname(CACHE_FILE), { recursive: true });
		fs.writeFileSync(CACHE_FILE, JSON.stringify(cache));
	} catch {
		// The cache only saves time. The build works without it.
	}
}

async function api(endpoint: string): Promise<Response> {
	const token = process.env.GITHUB_TOKEN;
	const response = await fetch(API + endpoint, {
		headers: {
			Accept: 'application/vnd.github+json',
			'User-Agent': 'astro-build',
			...(token ? { Authorization: `Bearer ${token}` } : {}),
		},
	});
	if (!response.ok) throw new Error(`GitHub answered ${response.status} for ${endpoint}`);
	return response;
}

async function fetchStats(repo: string): Promise<RepoStats> {
	const info = await (await api(`/repos/${repo}`)).json();

	// Asking for one commit per page makes the last page number equal the commit count.
	const latestResponse = await api(`/repos/${repo}/commits?per_page=1`);
	const latest = await latestResponse.json();
	const lastPage = latestResponse.headers.get('link')?.match(/[?&]page=(\d+)>; rel="last"/);

	return {
		updated: latest[0]?.commit.committer.date ?? info.pushed_at,
		commits: lastPage ? Number(lastPage[1]) : latest.length,
		language: info.language,
	};
}

const inFlight = new Map<string, Promise<RepoStats | null>>();

/**
 * On your own machine, returns null when GitHub can't be reached and nothing is cached, so pages leave the stats out.
 * On the deploy server it throws instead: a failed build keeps the last good site online.
 */
export function getRepoStats(repo: string): Promise<RepoStats | null> {
	let pending = inFlight.get(repo);
	if (!pending) {
		pending = (async () => {
			const cache = readCache();
			const cached = cache[repo];
			if (cached && Date.now() - cached.fetchedAt < CACHE_MS) return cached.stats;
			try {
				const stats = await fetchStats(repo);
				writeCache({ ...readCache(), [repo]: { fetchedAt: Date.now(), stats } });
				return stats;
			} catch (error) {
				if (process.env.CI) throw error;
				console.warn(`[github] ${repo}: ${(error as Error).message}`);
				return cached?.stats ?? null;
			}
		})();
		inFlight.set(repo, pending);
	}
	return pending;
}
