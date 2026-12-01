import { db } from './db';
import { promises as fs } from 'fs';
import path from 'path';

const LOCAL_DATA_FILE = path.join(process.cwd(), 'data', 'products.json');

const MERCHE_FALLBACK_PRODUCTS = [
    {
        id: 1,
        name: 'MERCHÉ Heavyweight DTF Tee',
        tagline: '280GSM combed cotton with ultra-crisp direct-to-film studio print.',
        category: 'DTF Apparel',
        price: 38,
        rating: 4.9,
        reviews: 42,
        description: 'Engineered for brands and creators who refuse flimsy promo tees. Printed with multi-pass DTF ink for gallery-sharp edges, soft hand-feel, and 50+ wash durability.',
        features: ['280GSM Heavyweight Cotton', 'Multi-Pass DTF Print', 'Pre-Shrunk Boxy Fit', 'Custom Neck Label Ready'],
        specs: { Fabric: '100% Combed Cotton', Print: 'High-Density DTF', Weight: '280 GSM', Sizes: 'S – XXL' },
        color: '#2563EB',
        iconName: 'Shirt',
        image: null,
    },
    {
        id: 2,
        name: 'Monolith Brand Merch Capsule',
        tagline: 'Complete wearable identity kit: DTF hoodie, tote, and woven cap.',
        category: 'Brand Merch',
        price: 115,
        rating: 5.0,
        reviews: 28,
        description: 'Turn your brand into something people wear with pride. Includes a heavyweight fleece hoodie, organic canvas tote, and structured cap finished with your visual identity.',
        features: ['DTF & Puff Print Options', '420GSM Fleece Hoodie', 'Organic Canvas Tote', 'Brand Packaging Included'],
        specs: { Pieces: '3-Item Capsule', Print: 'DTF + Embroidery', Turnaround: '5–7 Business Days', Edition: 'Studio Batch' },
        color: '#0A0D14',
        iconName: 'Package',
        image: null,
    },
    {
        id: 3,
        name: 'Editorial Typography Poster Set',
        tagline: 'Print-ready & physical archival posters with controlled grid typography.',
        category: 'Print & Craft',
        price: 45,
        rating: 4.8,
        reviews: 31,
        description: 'Museum-grade visual storytelling prints crafted with disciplined Swiss-editorial typography and bold cobalt-and-ink contrast.',
        features: ['300GSM Matte Archival Paper', 'Controlled Grid Typography', 'Print & Digital Files', 'A2 / A3 Formats'],
        specs: { Paper: '300GSM Cotton Rag', Finish: 'Archival Matte', Dimensions: 'A2 & A3', Delivery: 'Shipped + Digital' },
        color: '#1E40AF',
        iconName: 'Layers',
        image: null,
    },
    {
        id: 4,
        name: 'Signature DTF Brand Drop Pack',
        tagline: 'Custom 10-piece DTF t-shirt run for launches, pop-ups, and teams.',
        category: 'DTF Apparel',
        price: 290,
        rating: 4.9,
        reviews: 19,
        description: 'Launch your brand merch drop without massive minimums. Includes 10 heavyweight DTF-printed tees, artwork prep, and color-calibrated proofing.',
        features: ['10 Custom DTF Tees', 'Artwork & Color Proofing', 'Mixed Size Breakdown', 'Fast Studio Turnaround'],
        specs: { Quantity: '10 Units', Print: 'Full-Color DTF', GSM: '260–280 GSM', Proofing: 'Included' },
        color: '#2563EB',
        iconName: 'Shirt',
        image: null,
    },
    {
        id: 5,
        name: 'Minimalist Brand Identity Kit',
        tagline: 'Logo suite, typography hierarchy, color tokens, and brand book.',
        category: 'Identity Kits',
        price: 240,
        rating: 5.0,
        reviews: 36,
        description: 'A ready-to-deploy brand foundation designed with senior studio rigor—giving startups and creators an unmistakable, cohesive presence from day one.',
        features: ['Primary & Secondary Marks', 'Controlled Type System', 'Color & Usage Guide', 'Figma + Vector Files'],
        specs: { Formats: 'SVG, PDF, Figma', Typography: 'Curated Pairing', Revisions: '2 Studio Rounds', License: 'Full Commercial' },
        color: '#0A0D14',
        iconName: 'Palette',
        image: null,
    },
    {
        id: 6,
        name: 'Visual Storytelling Social Suite',
        tagline: '30 modular graphic design templates for campaigns & launches.',
        category: 'Graphic Design',
        price: 64,
        rating: 4.9,
        reviews: 54,
        description: 'Print and digital pieces with controlled typography. Built for effortless brand storytelling across Instagram, LinkedIn, pitch decks, and lookbooks.',
        features: ['30 Modular Layouts', 'Controlled Type Scales', 'Print & Digital Ready', 'Figma & Canva Compatible'],
        specs: { Templates: '30 Master Frames', Aspect: '4:5, 9:16, 16:9', Tools: 'Figma & Canva', License: 'Commercial Use' },
        color: '#38BDF8',
        iconName: 'PenTool',
        image: null,
    },
];

async function readLocalProducts() {
    try {
        const raw = await fs.readFile(LOCAL_DATA_FILE, 'utf8');
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
        }
    } catch {
        // Seed local store on first run
    }
    await writeLocalProducts(MERCHE_FALLBACK_PRODUCTS);
    return MERCHE_FALLBACK_PRODUCTS;
}

async function writeLocalProducts(items) {
    await fs.mkdir(path.dirname(LOCAL_DATA_FILE), { recursive: true });
    await fs.writeFile(LOCAL_DATA_FILE, JSON.stringify(items, null, 2), 'utf8');
}

// Fetch all products
export async function getProducts() {
    try {
        const result = await db.query('SELECT * FROM products ORDER BY id ASC');
        if (!result.rows || result.rows.length === 0) {
            return await readLocalProducts();
        }
        return result.rows.map(row => ({
            ...row,
            price: parseFloat(row.price),
        }));
    } catch {
        return await readLocalProducts();
    }
}

// Save (Insert or Update) product
export async function saveProduct(product) {
    const {
        id,
        name,
        tagline,
        category,
        price,
        description,
        features,
        specs,
        color,
        iconName,
        image,
    } = product;

    try {
        const featuresJson = JSON.stringify(features || []);
        const specsJson = JSON.stringify(specs || {});

        if (id) {
            const query = `
              UPDATE products 
              SET name=$1, tagline=$2, category=$3, price=$4, description=$5, features=$6, specs=$7, color=$8, "iconName"=$9
              WHERE id=$10
              RETURNING *
            `;
            const values = [name, tagline, category, price, description, featuresJson, specsJson, color, iconName, id];
            const result = await db.query(query, values);
            return result.rows[0];
        } else {
            const query = `
              INSERT INTO products (name, tagline, category, price, rating, reviews, description, features, specs, color, "iconName")
              VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
              RETURNING *
            `;
            const values = [name, tagline, category, price, 5.0, 0, description, featuresJson, specsJson, color, iconName];
            const result = await db.query(query, values);
            return result.rows[0];
        }
    } catch {
        // Persist in local JSON store when Postgres is unavailable
        const items = await readLocalProducts();
        if (id) {
            const idx = items.findIndex(item => item.id === Number(id));
            if (idx !== -1) {
                items[idx] = {
                    ...items[idx],
                    name,
                    tagline,
                    category,
                    price: parseFloat(price) || 0,
                    description,
                    features: features || items[idx].features || [],
                    specs: specs || items[idx].specs || {},
                    color: color || items[idx].color || '#2563EB',
                    iconName: iconName || items[idx].iconName || 'Package',
                    image: image !== undefined ? image : items[idx].image || null,
                };
                await writeLocalProducts(items);
                return items[idx];
            }
        }
        const nextId = items.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;
        const created = {
            id: nextId,
            name,
            tagline: tagline || '',
            category: category || 'DTF Apparel',
            price: parseFloat(price) || 0,
            rating: 5.0,
            reviews: 0,
            description: description || '',
            features: features || ['Studio Crafted', 'MERCHÉ Edition'],
            specs: specs || { Studio: 'MERCHÉ', Quality: 'Verified' },
            color: color || '#2563EB',
            iconName: iconName || 'Package',
            image: image || null,
        };
        items.push(created);
        await writeLocalProducts(items);
        return created;
    }
}

// Delete product
export async function deleteProduct(id) {
    try {
        await db.query('DELETE FROM products WHERE id = $1', [id]);
    } catch {
        const items = await readLocalProducts();
        const filtered = items.filter(item => item.id !== Number(id));
        await writeLocalProducts(filtered);
    }
}
