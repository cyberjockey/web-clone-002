const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
    try {
        const browser = await puppeteer.launch({ headless: 'new' });
        const page = await browser.newPage();
        await page.setViewport({ width: 1440, height: 900 });
        await page.goto('https://telhaclarke.com.au/', { waitUntil: 'networkidle2' });

        await new Promise(r => setTimeout(r, 4500)); // wait for loader

        const heroData = await page.evaluate(() => {
            const data = {};
            const heroWrapper = document.querySelector('.hero'); // Or whatever the class is
            const canvasImg = document.querySelector('img[src*="png-1"]');

            if (canvasImg) {
                const imgRect = canvasImg.getBoundingClientRect();
                data.imgWidth = imgRect.width;
                data.imgHeight = imgRect.height;
                data.imgSrc = canvasImg.src;
            } else {
                // Find all images
                const imgs = Array.from(document.querySelectorAll('img')).map(img => {
                    const rect = img.getBoundingClientRect();
                    return { src: img.src, width: rect.width, height: rect.height, top: rect.top };
                });
                data.imgs = imgs;
            }

            return data;
        });

        console.log(JSON.stringify(heroData, null, 2));

        const textData = await page.evaluate(() => {
            const el = document.querySelector('.home-hero-text') || document.body;
            let result = "";
            document.querySelectorAll('h1, h2, div, p').forEach(el => {
                if (el.innerText && el.innerText.includes('Driven by History')) {
                    const style = window.getComputedStyle(el);
                    result = {
                        fontSize: style.fontSize,
                        lineHeight: style.lineHeight,
                        fontWeight: style.fontWeight,
                        letterSpacing: style.letterSpacing,
                        textAlign: style.textAlign,
                        position: style.position,
                        bottom: style.bottom,
                        right: style.right,
                        fontFamily: style.fontFamily
                    };
                }
            });
            return result;
        });

        console.log("TEXT DATA:", JSON.stringify(textData, null, 2));

        await browser.close();
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
})();
