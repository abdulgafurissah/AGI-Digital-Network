export default function sitemap() {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://aginetwork.com';
    const routes = [
        '',
        '/services',
        '/how-it-works',
        '/work',
        '/insights',
        '/about',
        '/contact',
        '/privacy-policy',
        '/shop',
    ];

    return routes.map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: route === '' || route === '/insights' ? 'weekly' : 'monthly',
        priority: route === '' ? 1 : route === '/shop' ? 0.4 : 0.8,
    }));
}
