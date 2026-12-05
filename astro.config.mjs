// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1];
const base = process.env.GITHUB_ACTIONS && repositoryName && !repositoryName.endsWith('.github.io')
	? `/${repositoryName}`
	: '/';

// https://astro.build/config
export default defineConfig({
	base,
	vite: { plugins: [tailwindcss()] },
});
