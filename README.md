# EventsEye Trade Shows Scraper

**Scrape EventsEye.com to extract a comprehensive global database of B2B trade shows, exhibitions, and conferences.**

The EventsEye Trade Shows Scraper is a robust data extraction tool designed for enterprise event marketers, logistics planners, and B2B sales teams who need structured data on upcoming industry gatherings worldwide.

## What can this Crawler do?

- ✅ **Event Schedules** - Extract precise dates and cycles (annual, biennial, etc.) for upcoming trade shows.
- ✅ **Location Intelligence** - Capture the specific venue, city, and host country for logistics planning.
- ✅ **Organizer Identification** - Identify the entity organizing the trade show for direct B2B marketing.
- ✅ **Industry Sectoring** - Parse out the primary industries and sectors the trade show targets.
- ✅ **Export formats** - JSON, CSV, Excel, HTML.

## Why scrape EventsEye?

EventsEye is a premier global directory for exhibitions and trade shows. Scraping this database provides critical data for:

- 🎯 **B2B Marketing & Sales** - Build lists of upcoming trade shows in your target industry (e.g., "Information Technology in Germany") to plan your exhibition strategy or send sales teams to network.
- 📦 **Event Logistics** - For logistics and booth construction companies, identifying when and where major trade shows are happening is critical for lead generation.
- 📊 **Industry Research** - Analyze the density of trade shows across different global regions.

## What data can you extract?

| Data Field | Description | Example |
|------------|-------------|---------|
| **url** | Link to Event | "https://www.eventseye.com/fairs/f-..." |
| **name** | Trade Show Name | "CES 2025" |
| **date** | Schedule | "Jan. 07 - 10 2025" |
| **venue**| Physical Venue| "Las Vegas Convention Center" |
| **city** | City Location | "Las Vegas, NV" |
| **country**| Host Country | "USA" |
| **cycle** | Event Frequency | "once a year" |
| **organizer**| Event Planner | "Consumer Technology Association" |
| **industries**| Target Sectors | `["Consumer Electronics", "Telecommunications"]` |

## How to use

1. **Click "Try for free"** to start.
2. **Enter your input** - Provide EventsEye category or search URLs (e.g. `https://www.eventseye.com/fairs/c1_trade-shows_information-technology.html`).
3. **Configure options** - Set the maximum number of trade shows to extract.
4. **Start the scraper** - Click Start.

## Cost to scrape

This actor operates on a Pay-Per-Event (PPE) model:
- You pay **$0.05 per 1,000 runs** (Start event).
- You pay **$4.00 per 1,000 trade shows** extracted. (B2B Event Data).

## Is it legal?

Yes, scraping publicly available event directories is standard practice for marketing and logistics planning. Ensure you utilize proxy rotation and respect concurrency limits.

---

**License**: Apache-2.0 | **Version**: 1.0
