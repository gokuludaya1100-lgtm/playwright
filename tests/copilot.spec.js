import { test, expect } from '@playwright/test';

test('Get Nike football prices from Amazon', async ({ page }) => {
  // Navigate to Amazon
  await page.goto('https://www.amazon.com/');

  // Find the search box and type "nike football"
  await page.fill('#twotabsearchtextbox', 'nike football');
  await page.click('#nav-search-submit-button');

  // Wait for search results to load
  await page.waitForSelector('.s-main-slot');

  // Get all product containers
  const products = await page.$$('.s-result-item[data-component-type="s-search-result"]');

  console.log('Number of products:', products.length);

  const nikeFootballPrices = [];

  for (const product of products.slice(0, 5)) { // limit to first 5 for debug
    try {
      // Get the title
      const titleElement = await product.$('h2 a span');
      if (!titleElement) continue;
      const title = await titleElement.textContent();
      console.log('Product title:', title);

      // Check if title contains "Nike" (case insensitive)
      if (title && title.toLowerCase().includes('nike')) {
        console.log('Found Nike product:', title);
        // Get the price
        const priceElement = await product.$('.a-price .a-offscreen');
        if (priceElement) {
          const price = await priceElement.textContent();
          nikeFootballPrices.push(price);
        }
      }
    } catch (e) {
      // Skip if error
    }
  }

  // Log the prices to terminal
  console.log('Nike Football Prices:');
  nikeFootballPrices.forEach(price => console.log(price));
});