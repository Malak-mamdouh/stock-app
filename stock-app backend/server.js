const express = require("express");
const cors = require("cors");
const puppeteer = require("puppeteer");

const app = express();
app.use(cors());

const STOCKS = ["AAPL", "GOOG", "MSFT", "TSLA"];

let browser;

async function initBrowser() {
  browser = await puppeteer.launch({ headless: "new" });
}
initBrowser();

async function getStockData(symbol) {
  const page = await browser.newPage();
  const url = `https://finance.yahoo.com/quote/${symbol}`;

  await page.goto(url, {
    waitUntil: "domcontentloaded",
    timeout: 40000
  });

  const data = await page.evaluate(() => {
    const getText = (selector) =>
      document.querySelector(selector)?.innerText?.trim() || null;

    return {
      price: getText('[data-field="regularMarketPrice"]'),
      dayRange: getText('[data-field="regularMarketDayRange"]'),
      week52Range: getText('[data-field="fiftyTwoWeekRange"]'),
    };
  });

  await page.close();
  return data;
}

app.get("/api/stocks", async (req, res) => {
  const results = [];

  for (const symbol of STOCKS) {
    try {
      const data = await getStockData(symbol);
      results.push({ symbol, name: symbol, ...data });
    } catch (err) {
      console.error(symbol, err.message);
    }
  }

  res.json(results);
});

app.listen(3000, () => {
  console.log("Server running http://localhost:3000/api/stocks");
});
