import type { Project } from '../data/projects';

/** One patch of the quilt: the intro (`project` is null) or a project, and its column span on the 12-column grid. */
export interface Patch {
	project: Project | null;
	span: number;
}

/**
 * Orders the projects by priority and sizes them for the page. The result depends only on the
 * priorities and the order of `projects`, so the page never shuffles.
 *
 * - The intro comes first, then the projects by priority: 1 first, then 2, 3 and so on. Projects in
 *   the same tier keep their order in `projects.ts`.
 * - They fill rows of two, one wide patch (7 columns) and one narrow (5). The wide patch is on the
 *   right in the first row, the left in the second, and so on, so the rows zigzag.
 * - The intro is always the narrow patch next to the first project.
 * - When two projects from different tiers share a row, the higher tier gets the wide patch, on
 *   whichever side the zigzag puts it. When they're from the same tier, the earlier one in the file
 *   goes on the left and the zigzag decides which is wide.
 * - When one project would be left alone in the last row, the last three share it at 4 columns each.
 */
export function layOutQuilt(projects: Project[]): Patch[] {
	const cells: (Project | null)[] = [null, ...[...projects].sort((a, b) => a.priority - b.priority)];
	if (cells.length === 1) return [{ project: null, span: 12 }];

	const rowOfThree = cells.length % 2 === 1 ? cells.splice(-3) : [];
	const patches: Patch[] = [];

	for (let row = 0; row * 2 < cells.length; row++) {
		const [first, second] = cells.slice(row * 2, row * 2 + 2);
		const wideOnLeft = row % 2 === 1;
		const spans = wideOnLeft ? [7, 5] : [5, 7];
		// The intro (only ever `first`, in the first row) and a same-tier pair stay in order.
		// A pair from different tiers puts the higher tier (`first`, after sorting) on the wide side.
		const sameTier = first !== null && second !== null && first.priority === second.priority;
		const keepOrder = first === null || sameTier || wideOnLeft;
		const [left, right] = keepOrder ? [first, second] : [second, first];
		patches.push({ project: left, span: spans[0] }, { project: right, span: spans[1] });
	}

	return [...patches, ...rowOfThree.map((project) => ({ project, span: 4 }))];
}
