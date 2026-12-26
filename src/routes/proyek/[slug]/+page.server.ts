import { error } from '@sveltejs/kit';
import { getProject, projectSlugs } from '../../../lib/projects';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = () => projectSlugs.map((slug) => ({ slug }));

export const load: PageServerLoad = ({ params }) => {
	const project = getProject(params.slug);
	if (!project) error(404, 'Project not found');
	return { project };
};
