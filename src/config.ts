export interface ScraperInput {
    startUrls: Array<{ url: string }>;
    maxItems?: number;
    proxyConfiguration?: {
        useApifyProxy?: boolean;
        apifyProxyGroups?: string[];
        apifyProxyCountry?: string;
    };
}

export interface OutputData {
    url: string;
    name: string;
    date: string;
    venue: string;
    city: string;
    country: string;
    cycle: string;
    organizer: string;
    industries: string[];
    description: string;
    scrapedAt: string;
}

export const SELECTORS = {
    // Search pages (EventsEye uses table rows for listings)
    LISTING_LINK: 'table.mtb tr td:nth-child(1) a, table.lista tr td:nth-child(1) a',
    PAGINATION_NEXT: 'a:has-text("Next"), a:has-text(">>")',

    // Detail pages
    DETAIL_NAME: 'h1',
    // EventsEye often puts the core details in a specific table structure
    DETAIL_TABLE_ROWS: 'table.mtb tr, table.fiche tr',
    DETAIL_DESC: '.description, p' // Generic fallback for description
};

export const CONFIG = {
    MAX_RETRIES: 3, 
    REQUEST_TIMEOUT: 60000,
    MAX_CONCURRENCY: 3, 
};
