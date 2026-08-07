const puppeteer = require('puppeteer');

(async () => {
  try {
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    
    // Capture console messages
    page.on('console', msg => console.log('BROWSER CONSOLE:', msg.type().toUpperCase(), msg.text()));
    
    // Capture page errors (uncaught exceptions)
    page.on('pageerror', err => console.log('BROWSER PAGE ERROR:', err.toString()));
    
    // Go to the dev server
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle0', timeout: 15000 });
    
    console.log("Page loaded. Checking for #root content...");
    const rootHtml = await page.evaluate(() => document.getElementById('root').innerHTML);
    console.log("Root HTML length:", rootHtml.length);
    
    await browser.close();
  } catch (err) {
    console.error("Puppeteer Script Error:", err);
  }
})();
