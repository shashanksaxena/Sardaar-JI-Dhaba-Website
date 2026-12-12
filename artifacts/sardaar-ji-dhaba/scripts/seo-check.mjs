import { access, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outputRoot = path.join(appRoot, 'dist/public');
const sitemap = await readFile(path.join(outputRoot, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
const titles = new Set();
const descriptions = new Set();
const results = [];

function assert(condition, message) {
    if (!condition) throw new Error(message);
}

function routeFile(url) {
    const route = new URL(url).pathname;
    return path.join(outputRoot, route === '/' ? 'index.html' : `${route.slice(1)}/index.html`);
}

function schemasFrom(html) {
    return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
}

for (const url of urls) {
    const route = new URL(url).pathname;
    const html = await readFile(routeFile(url), 'utf8');
    const title = html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? '';
    const description = html.match(/<meta name="description" content="([^"]*)">/)?.[1] ?? '';
    const canonical = html.match(/<link rel="canonical" href="([^"]*)">/)?.[1] ?? '';
    const h1Count = (html.match(/<h1\b/g) ?? []).length;
    const schemas = schemasFrom(html);
    const head = html.split('</head>')[0] ?? '';
    const headSchemas = schemasFrom(head);
    const cityIntro = ['/locations/noida/', '/locations/prayagraj/'].includes(route) ? html.match(/<h1\b[\s\S]*?<\/section>/)?.[0] ?? '' : '';
    const cityIntroWords = cityIntro.replace(/<[^>]*>/g, ' ').replace(/&(?:amp|quot|#x27|lt|gt);/g, ' ').trim().split(/\s+/).filter(Boolean).length;
    const checks = {
        title: title.length > 0 && title.length <= 60 && !titles.has(title),
        description: description.length > 0 && description.length <= 155 && !descriptions.has(description),
        canonical: canonical === url,
        h1: h1Count === 1,
        jsonld: schemas.length > 0 && schemas.length === headSchemas.length,
        sitemap: urls.includes(url),
        noKeywords: !/<meta\s+name="keywords"/i.test(html),
    };

    assert(!html.includes('Description pending confirmation') && !html.includes('Guest quote placeholder'), `${route}: unfinished placeholder content is published`);
    assert(!/<a\b[^>]+href="\/(?:noida|prayagraj)"/i.test(html), `${route}: internal links must use canonical location URLs`);
    const internalLinks = [...html.matchAll(/<a\b[^>]+href="(\/[^"]*)"/gi)].map(match => match[1]);
    for (const href of internalLinks) {
        const pathname = new URL(href, url).pathname;
        assert(pathname === '/' || pathname.endsWith('/'), `${route}: internal link must use its trailing-slash canonical path: ${href}`);
    }
    const ogImage = html.match(/<meta property="og:image" content="([^"]*)">/)?.[1] ?? '';
    assert(ogImage.length > 0, `${route}: Open Graph image is missing`);
    const ogImageUrl = new URL(ogImage, url);
    if (ogImageUrl.origin === new URL(url).origin) {
        try {
            await access(path.join(outputRoot, ogImageUrl.pathname.replace(/^\//, '')));
        } catch {
            assert(false, `${route}: Open Graph image file is missing: ${ogImageUrl.pathname}`);
        }
    }

    const images = [...html.matchAll(/<img\b[^>]*src="([^"]+)"[^>]*alt="([^"]*)"/gi)];
    for (const [, imageSrc, imageAlt] of images) {
        assert(imageAlt.trim().length > 0, `${route}: image has no descriptive alt text`);
        if (imageSrc.startsWith('/')) {
            try {
                await access(path.join(outputRoot, imageSrc.replace(/^\//, '')));
            } catch {
                assert(false, `${route}: image file is missing: ${imageSrc}`);
            }
        }
    }

    for (const schema of schemas) {
        assert(schema['@context'] === 'https://schema.org', `${route}: JSON-LD context missing`);
        if (schema['@type'] === 'Organization') {
            assert(schema.name && schema.url && schema.logo && schema.foundingDate && Array.isArray(schema.sameAs), `${route}: Organization required field missing`);
        }
        if (schema['@type'] === 'WebSite') assert(schema.name && schema.url, `${route}: WebSite required field missing`);
        if (schema['@type'] === 'Restaurant') {
            assert(schema.name && schema.url && schema.telephone, `${route}: Restaurant required field missing`);
            assert(schema.geo === undefined || (Number.isFinite(schema.geo.latitude) && Number.isFinite(schema.geo.longitude)), `${route}: invalid restaurant geo`);
            assert(Array.isArray(schema.servesCuisine) && schema.hasMenu, `${route}: Restaurant schema fields missing`);
            if (route === '/locations/prayagraj/') assert(Array.isArray(schema.openingHoursSpecification), `${route}: verified opening hours missing`);
            if (route === '/locations/noida/') {
                assert(!schema.openingHoursSpecification, `${route}: do not publish unverified opening hours`);
                assert(Number.isFinite(schema.geo?.latitude) && Number.isFinite(schema.geo?.longitude), `${route}: verified map coordinates missing`);
            }
            if (route === '/') {
                assert(schema.priceRange === '₹₹', `${route}: Restaurant priceRange missing`);
                assert(['North Indian', 'Punjabi', 'Desi Chinese'].every(cuisine => schema.servesCuisine.includes(cuisine)), `${route}: Restaurant cuisine list incomplete`);
                assert(schema.sameAs.includes('https://www.instagram.com/sardaarjidhaba/'), `${route}: Instagram sameAs missing`);
                assert(schema.sameAs.includes('https://www.zomato.com/allahabad/sardaar-ji-1-civil-lines'), `${route}: Zomato sameAs missing`);
                assert(Array.isArray(schema.department) && schema.department.length === 2, `${route}: expected the two configured restaurant outlets`);
                for (const department of schema.department) {
                    assert(department.address?.['@type'] === 'PostalAddress' && department.address.addressLocality && department.address.addressRegion, `${route}: restaurant department address missing`);
                }
                assert(schema.department.some(department => department.address?.addressLocality === 'Noida'), `${route}: Noida outlet missing`);
                assert(!schema.department.some(department => department.address?.streetAddress === 'Sector 64'), `${route}: unverified Sector 64 location must not be published`);
                assert(schema.department.some(department => department.address?.addressLocality === 'Prayagraj'), `${route}: Prayagraj outlet missing`);
            } else {
                assert(schema.address?.['@type'] === 'PostalAddress', `${route}: branch Restaurant address missing`);
            }
        }
        if (schema['@type'] === 'FAQPage') assert(Array.isArray(schema.mainEntity) && schema.mainEntity.length > 0, `${route}: FAQPage questions missing`);
        if (schema['@type'] === 'FAQPage') {
            for (const item of schema.mainEntity) {
                assert(html.includes(item.name) && html.includes(item.acceptedAnswer.text), `${route}: visible FAQ content does not match FAQPage JSON-LD`);
            }
        }
        if (schema['@type'] === 'BlogPosting') assert(schema.headline && schema.author && schema.mainEntityOfPage, `${route}: BlogPosting required field missing`);
        if (schema['@type'] === 'Recipe') assert(schema.name && schema.image && Array.isArray(schema.recipeIngredient) && schema.recipeIngredient.length > 0 && Array.isArray(schema.recipeInstructions) && schema.recipeInstructions.length > 0, `${route}: Recipe required field missing`);
        if (schema['@type'] === 'BreadcrumbList') assert(Array.isArray(schema.itemListElement) && schema.itemListElement.length >= 2, `${route}: BreadcrumbList required field missing`);
        if (schema['@type'] === 'Menu') assert(Array.isArray(schema.hasMenuSection) && schema.hasMenuSection.length > 0, `${route}: Menu sections missing`);
    }

    titles.add(title);
    descriptions.add(description);
    if (['/locations/noida/', '/locations/prayagraj/'].includes(route)) assert(cityIntroWords >= 80, `${route}: city introduction has only ${cityIntroWords} words`);
    results.push({ route, ...checks });
}

assert(urls.length > 0, 'Sitemap contains no URLs');
assert(new Set(urls).size === urls.length, 'Sitemap contains duplicate URLs');
assert(urls.every(url => new URL(url).pathname === '/' || new URL(url).pathname.endsWith('/')), 'Every non-root sitemap URL must use the trailing-slash canonical path');
assert(!urls.some(url => ['/noida', '/prayagraj'].includes(new URL(url).pathname)), 'Legacy city aliases must not be listed in the sitemap');
const adminHtml = await readFile(path.join(outputRoot, 'admin/index.html'), 'utf8');
assert(/<meta name="robots" content="noindex, nofollow">/.test(adminHtml), 'Admin route must be noindex');
const robots = await readFile(path.join(outputRoot, 'robots.txt'), 'utf8');
assert(robots.includes(`Sitemap: ${new URL(urls[0]).origin}/sitemap.xml`), 'robots.txt sitemap declaration missing');
assert(robots.includes('Disallow: /api'), 'robots.txt must keep API routes out of crawlers');
assert(!robots.includes('Disallow: /admin'), 'Admin must remain crawlable so search engines can see its noindex directive');
const headers = await readFile(path.join(outputRoot, '_headers'), 'utf8');
for (const header of ['X-Content-Type-Options: nosniff', 'Referrer-Policy: strict-origin-when-cross-origin', 'X-Frame-Options: DENY', 'Permissions-Policy: camera=(), microphone=(), geolocation=()', 'Strict-Transport-Security: max-age=31536000']) {
    assert(headers.includes(header), `Security response header missing: ${header}`);
}
const redirects = await readFile(path.join(outputRoot, '_redirects'), 'utf8');
assert(redirects.includes('/noida /locations/noida/ 301'), 'Noida alias must redirect directly to its canonical URL');
assert(redirects.includes('/prayagraj /locations/prayagraj/ 301'), 'Prayagraj alias must redirect directly to its canonical URL');
assert(redirects.includes('/best-restaurant-for-marriage-anniversary-party-and-get-together-in-allahabad-sardaar-ji-prayagraj/ /locations/prayagraj/ 301'), 'Legacy Prayagraj event URL must redirect to the relevant outlet page');
for (const [source, destination] of [
    ['/blog/paneer-tikka', '/blog/restaurant-style-paneer-tikka/'],
    ['/blog/butter-chicken', '/blog/restaurant-style-butter-chicken/'],
    ['/blog/dal-makhani', '/blog/restaurant-style-dal-makhani/'],
]) {
    assert(redirects.includes(`${source} ${destination} 301`), `${source}: legacy recipe URL must redirect to its current article`);
}
assert(redirects.includes('/blog/restaurant-billing-software-for-restaurants https://petupos.com/ 301'), 'Legacy restaurant billing software article must redirect to the relevant PetuPOS site');
assert(redirects.includes('/blog/best-restaurant-pos-software-india-2026 https://petupos.com/ 301'), 'Legacy restaurant POS article must redirect to the relevant PetuPOS site');

const columns = ['route', 'title', 'description', 'canonical', 'h1', 'jsonld', 'sitemap', 'noKeywords'];
const widths = Object.fromEntries(columns.map(column => [column, Math.max(column.length, ...results.map(result => String(result[column]).length))]));
console.log(columns.map(column => column.padEnd(widths[column])).join(' | '));
console.log(columns.map(column => '-'.repeat(widths[column])).join('-+-'));
for (const result of results) console.log(columns.map(column => String(result[column]).padEnd(widths[column])).join(' | '));

const failures = results.filter(result => Object.values(result).some(value => value === false));
if (failures.length > 0) process.exitCode = 1;
console.log(`\n${results.length} routes checked; ${failures.length} route failures.`);
