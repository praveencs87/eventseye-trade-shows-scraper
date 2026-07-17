import { Actor } from 'apify';
import { ScraperInput, OutputData, SELECTORS } from '../config.js';

export async function handleDetailPage(
    context: any,
    input: ScraperInput,
    state: { extractedCount: number }
): Promise<void> {
    const { page, request, log } = context;

    log.info(`Extracting trade show from: ${request.url}`);

    if (input.maxItems && state.extractedCount >= input.maxItems) {
        log.info('Max items reached. Skipping extraction.');
        return;
    }

    try {
        await page.waitForSelector(SELECTORS.DETAIL_NAME, { timeout: 15000 });
    } catch (e) {
        log.warning(`Timeout waiting for name on ${request.url}`);
    }

    const name = await page.locator(SELECTORS.DETAIL_NAME).first().textContent().catch(() => '') || '';
    
    // Parse the table rows for key/value pairs (EventsEye uses a lot of tabular data)
    let date = '';
    let venue = '';
    let city = '';
    let country = '';
    let cycle = '';
    let organizer = '';
    const industries: string[] = [];

    const rows = await page.locator(SELECTORS.DETAIL_TABLE_ROWS).all().catch(() => []);
    
    for (const row of rows) {
        const text = await row.textContent().catch(() => '') || '';
        const lower = text.toLowerCase();
        
        if (lower.includes('date:')) {
            date = text.replace(/date:/i, '').trim();
        } else if (lower.includes('venue:')) {
            venue = text.replace(/venue:/i, '').trim();
        } else if (lower.includes('city:')) {
            city = text.replace(/city:/i, '').trim();
        } else if (lower.includes('country:')) {
            country = text.replace(/country:/i, '').trim();
        } else if (lower.includes('cycle:')) {
            cycle = text.replace(/cycle:/i, '').trim();
        } else if (lower.includes('organizer:')) {
            organizer = text.replace(/organizer:/i, '').trim();
        } else if (lower.includes('industries:') || lower.includes('sectors:')) {
            const indText = text.replace(/industries:/i, '').replace(/sectors:/i, '').trim();
            if (indText) {
                industries.push(...indText.split(',').map((s: string) => s.trim()));
            }
        }
    }

    // Try to find a general description if available, though EventsEye relies mostly on the table
    const description = await page.locator(SELECTORS.DETAIL_DESC).first().textContent().catch(() => '') || '';

    const data: OutputData = {
        url: request.url,
        name: name.replace(/\s+/g, ' ').trim(),
        date: date.replace(/\s+/g, ' ').trim(),
        venue: venue.replace(/\s+/g, ' ').trim(),
        city: city.replace(/\s+/g, ' ').trim(),
        country: country.replace(/\s+/g, ' ').trim(),
        cycle: cycle.replace(/\s+/g, ' ').trim(),
        organizer: organizer.replace(/\s+/g, ' ').trim(),
        industries: industries.filter(Boolean),
        description: description.trim(),
        scrapedAt: new Date().toISOString(),
    };

    if (data.name) {
        await Actor.pushData(data);
        await Actor.charge({ eventName: 'trade-show-extracted', count: 1 });
        state.extractedCount++;
        log.info(`✅ SAVED: ${data.name} (${state.extractedCount}/${input.maxItems || 'unlimited'})`);
    } else {
        log.warning(`Failed to extract core data from: ${request.url}`);
    }
}
