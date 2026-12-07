const MINUTE_MS = 60_000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;
const WEEK_MS = 7 * DAY_MS;
const FUTURE_GRACE_MS = 5 * MINUTE_MS;

const monthYear = new Intl.DateTimeFormat('en-US', {
	month: 'short',
	year: 'numeric',
	timeZone: 'UTC',
});

const fullDate = new Intl.DateTimeFormat('en-US', {
	month: 'short',
	day: 'numeric',
	year: 'numeric',
	timeZone: 'UTC',
});

function toDate(value: Date | string): Date {
	return value instanceof Date ? value : new Date(value);
}

function timeOfDayMs(date: Date): number {
	return (
		((date.getUTCHours() * 60 + date.getUTCMinutes()) * 60 + date.getUTCSeconds()) * 1000 +
		date.getUTCMilliseconds()
	);
}

/** Whole calendar months elapsed between `from` and `to` in UTC (assuming `from <= to`). */
function wholeMonthsElapsed(from: Date, to: Date): number {
	let months =
		(to.getUTCFullYear() - from.getUTCFullYear()) * 12 + (to.getUTCMonth() - from.getUTCMonth());

	const dayDiff = to.getUTCDate() - from.getUTCDate();
	if (dayDiff < 0 || (dayDiff === 0 && timeOfDayMs(to) < timeOfDayMs(from))) {
		months -= 1;
	}

	return months;
}

/**
 * Formats a repository's last-updated timestamp as a compact relative time for the past year
 * (`Just now`, `5m ago`, `2h ago`, `3d ago`, `2w ago`, `1mo ago`) and `May 2025` once it is
 * a year or older. Uses `"mo"` for months so `"m"` always means minutes.
 */
export function formatUpdatedDate(value: Date | string, now: Date = new Date()): string {
	const date = toDate(value);
	if (Number.isNaN(date.getTime())) return '';

	const diffMs = now.getTime() - date.getTime();
	if (diffMs < -FUTURE_GRACE_MS) return monthYear.format(date);
	if (diffMs < MINUTE_MS) return 'Just now';
	if (diffMs < HOUR_MS) return `${Math.floor(diffMs / MINUTE_MS)}m ago`;
	if (diffMs < DAY_MS) return `${Math.floor(diffMs / HOUR_MS)}h ago`;
	if (diffMs < WEEK_MS) return `${Math.floor(diffMs / DAY_MS)}d ago`;

	const months = wholeMonthsElapsed(date, now);
	if (months < 1) return `${Math.floor(diffMs / WEEK_MS)}w ago`;
	if (months < 12) return `${months}mo ago`;
	return monthYear.format(date);
}

/** Exact UTC calendar date (e.g. `Nov 12, 2026`) for `<time title>` tooltips. */
export function formatFullDate(value: Date | string): string {
	const date = toDate(value);
	if (Number.isNaN(date.getTime())) return '';
	return fullDate.format(date);
}
