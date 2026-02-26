const puppeteer = require('puppeteer');

(async () => {
    try {
        const browser = await puppeteer.launch({ headless: 'new' });
        const page = await browser.newPage();
        await page.setViewport({ width: 1440, height: 900 });
        await page.goto('https://telhaclarke.com.au/', { waitUntil: 'networkidle2' });
        
        // Wait for loader to finish
        await new Promise(r => setTimeout(r, 4500));
        await page.screenshot({ path: 'hero_step1.png' });
        
        // Scroll 400px
        await page.evaluate(() => window.scrollBy(0, 400));
        await new Promise(r => setTimeout(r, 500));
        await page.screenshot({ path: 'hero_step2.png' });

        // Scroll another 400px
        await page.evaluate(() => window.scrollBy(0, 400));
        await new Promise(r => setTimeout(r, 500));
        await page.screenshot({ path: 'hero_step3.png' });

        await browser.close();
        console.log("Screenshots captured");
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
})();
