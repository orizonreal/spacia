/*
 * SPACIA landing page settings.
 * Edit the values below, then run `node tools/generate-seo.js` so the static
 * SEO files (canonical, JSON-LD, robots.txt, sitemap.xml, llms.txt and the
 * Google Search Console meta tag) stay in sync with this file.
 */
(function () {
  const SITE_URL = 'https://www.spacia-madhyamgram.in';
  const PHONE = '+91 84449 11007';
  const WHATSAPP_NUMBER = '918444911007';

  // Google Apps Script web app that saves every enquiry in the Google Sheet. If this is empty or
  // fails, the visitor sees a "Send on WhatsApp" button instead (WhatsApp never opens by itself).
  // If the script's host changes, update connect-src in vercel.json too.
  const LEAD_ENDPOINT = 'https://script.google.com/macros/s/AKfycbxTkloMTfGVL5IYde48cgxYX1l6OAVikYhSKXEpGF8ddbSWA28Kbz2ZMrt3sU2OGYqC/exec';

  // Google Tag Manager is hard-coded in the <head> of index.html and 404.html; this value is
  // for reference only (site.js never injects GTM). GA4 and the Meta Pixel are configured
  // inside GTM, so keep the next two empty to avoid double counting.
  const GTM_ID = 'GTM-WX5GS62L';
  const GA4_ID = '';
  const META_PIXEL_ID = '';

  // Google Search Console is verified with the root file googleb66561e3103864b6.html.

  // Project coordinates for the ApartmentComplex schema. Not yet verified.
  // TODO: copy the exact pin from Google Maps (right-click the site > copy coordinates).
  const GEO = { latitude: null, longitude: null };

  window.SPACIA_CONFIG = Object.freeze({
    SITE_URL,
    PHONE,
    WHATSAPP_NUMBER,
    LEAD_ENDPOINT,
    GA4_ID,
    GTM_ID,
    META_PIXEL_ID,
    GEO: Object.freeze(GEO),
    LAST_UPDATED: '2026-11-18',
    socialImage: 'assets/images/spacia-social-1200x630.jpg',
    startingConfiguration: '3 BHK + 2T',
    prices: Object.freeze({
      '3 BHK + 2T': '₹81.30 Lacs',
      '3 BHK + 3T': '₹1.03 Cr',
      '4 BHK + 3T': '₹1.19 Cr'
    }),
    projectName: 'Srijan Spacia',
    developerName: 'Srijan Realty',
    address: 'Jessore Road South, Mouza Doharia, Ward 09, beside Reliance Mall, Madhyamgram, Kolkata 700129',
    reraNumber: 'WBRERA/P/NOR/2025/003059',
    channelPartnerReraNumber: 'WBRERA/A/SOU/2025/000652',
    reraCompletionDate: '31 December 2032',
    developerPossessionTarget: '2030'
  });
})();
