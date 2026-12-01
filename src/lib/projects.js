import { promises as fs } from 'fs';
import path from 'path';

const PROJECTS_FILE = path.join(process.cwd(), 'data', 'projects.json');

const SEED_PROJECTS = [
    {
        id: 1,
        title: 'Monolith Streetwear — Brand & DTF Capsule',
        client: 'Monolith Apparel',
        category: 'Merch & DTF',
        year: '2026',
        description:
            'End-to-end visual identity, custom DTF t-shirt graphics, and heavyweight capsule packaging designed for a sold-out Accra & London pop-up drop.',
        deliverables: ['Brand Identity', 'DTF T-Shirts', 'Packaging Design'],
        image: '/uploads/merche-dtf-tee.jpg',
        link: '/marketplace/1',
        featured: true,
    },
    {
        id: 2,
        title: 'Aurelia Studio — Brand-First Web Flagship',
        client: 'Aurelia Creative',
        category: 'Web Design',
        year: '2026',
        description:
            'A minimalist, typography-led studio website built around controlled Swiss grids, fluid scroll choreography, and high-converting inquiry flows.',
        deliverables: ['Web Design', 'Art Direction', 'Typography System'],
        image: '/uploads/merche-web-flagship.jpg',
        link: '/marketplace/4',
        featured: false,
    },
    {
        id: 3,
        title: 'Kroma Collective — Identity & Visual Storytelling',
        client: 'Kroma Labs',
        category: 'Brand Identity',
        year: '2026',
        description:
            'Complete brand architecture, embossed stationery, editorial guidelines, and print/digital storytelling assets crafted for category authority.',
        deliverables: ['Logo Suite', 'Brand Guidelines', 'Print & Digital'],
        image: '/uploads/merche-brand-kit.jpg',
        link: '/marketplace/6',
        featured: false,
    },
];

async function readProjectsFile() {
    try {
        const raw = await fs.readFile(PROJECTS_FILE, 'utf8');
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
            return parsed;
        }
    } catch {
        // Seed file on first read
    }
    await writeProjectsFile(SEED_PROJECTS);
    return SEED_PROJECTS;
}

async function writeProjectsFile(items) {
    await fs.mkdir(path.dirname(PROJECTS_FILE), { recursive: true });
    await fs.writeFile(PROJECTS_FILE, JSON.stringify(items, null, 2), 'utf8');
}

export async function getProjects() {
    return await readProjectsFile();
}

export async function saveProject(project) {
    const items = await readProjectsFile();
    const deliverables = Array.isArray(project.deliverables)
        ? project.deliverables
        : typeof project.deliverables === 'string'
        ? project.deliverables
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean)
        : [];

    if (project.id) {
        const idx = items.findIndex((p) => p.id === Number(project.id));
        if (idx !== -1) {
            items[idx] = {
                ...items[idx],
                title: project.title,
                client: project.client || '',
                category: project.category || 'Brand Identity',
                year: project.year || new Date().getFullYear().toString(),
                description: project.description || '',
                deliverables,
                image: project.image !== undefined ? project.image : items[idx].image || null,
                link: project.link || '',
                featured: Boolean(project.featured),
            };
            await writeProjectsFile(items);
            return items[idx];
        }
    }

    const nextId = items.reduce((max, p) => Math.max(max, Number(p.id) || 0), 0) + 1;
    const created = {
        id: nextId,
        title: project.title,
        client: project.client || 'Studio Client',
        category: project.category || 'Brand Identity',
        year: project.year || new Date().getFullYear().toString(),
        description: project.description || '',
        deliverables,
        image: project.image || null,
        link: project.link || '',
        featured: Boolean(project.featured),
    };
    items.unshift(created);
    await writeProjectsFile(items);
    return created;
}

export async function deleteProject(id) {
    const items = await readProjectsFile();
    const filtered = items.filter((p) => p.id !== Number(id));
    await writeProjectsFile(filtered);
}
