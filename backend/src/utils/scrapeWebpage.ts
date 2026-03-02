import puppeteer, { Browser, Page } from "puppeteer";
import * as cheerio from "cheerio";

let browser: Browser | null = null;

type TextNode = {
    selector: string;
    text: string;
};


export interface VisibleElement {
  selector: string;
  text: string;
  tag: string;
  className: string;
}

const IMPORTANT_TAGS = new Set([
  "span",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "a",
  "button",
  "p",
  "strong",
  "b",
  "label"
]);

function isVisible(el: any): boolean {

  if (!el.attribs) return true;

  const style = el.attribs.style || "";

  if ("hidden" in el.attribs) return false;
  if (el.attribs["aria-hidden"] === "true") return false;
  if (style.includes("display:none")) return false;
  if (style.includes("visibility:hidden")) return false;

  return true;
}

function hasChildText($: cheerio.CheerioAPI, el: any): boolean {

  return $(el)
    .children()
    .toArray()
    .some(child => {
      const text = $(child).text().trim();
      return text.length > 0;
    });
}

function getSelector(el: any): string {

  let selector = el.tagName.toLowerCase();

  if (el.attribs?.id) {
    selector += `#${el.attribs.id}`;
  } else if (el.attribs?.class) {
    selector += `.${el.attribs.class.split(" ")[0]}`;
  }

  return selector;
}

export function extractVisibleLeafElements(html: string): VisibleElement[] {

  const $ = cheerio.load(html);

  $("script, style, noscript, meta, link").remove();

  const result: VisibleElement[] = [];

  $("body *").each((_, el) => {

    const tag = el.tagName.toLowerCase();

    // Only important tags
    if (!IMPORTANT_TAGS.has(tag)) return;

    if (!isVisible(el)) return;

    // Skip containers (only leaf nodes)
    if (hasChildText($, el)) return;

    const text = $(el)
      .text()
      .trim()
      .replace(/\s+/g, " ");

    // Skip small useless text
    if (!text || text.length < 2) return;

    result.push({
      selector: getSelector(el),
      text,
      tag: el.tagName.toUpperCase(),
      className: el.attribs?.class || ""
    });

  });

  return result;
}



export async function initBrowser(): Promise<void> {

    if (!browser) {

        browser = await puppeteer.launch({
            headless: true,
            args: ["--no-sandbox", "--disable-setuid-sandbox"]
        });

        console.log("Browser initialized");
    }
}

// extract visible text + selector
export async function extractHTML(url: string): Promise<TextNode[]> {

    if (!browser) {
        throw new Error("Browser not initialized");
    }

    const page: Page = await browser.newPage();

    try {

        await page.goto(url, {
            waitUntil: "networkidle2",
            timeout: 60000
        });

        const html: string = await page.content();

        const extracted = extractVisibleLeafElements(html);
         

        //Comparing the two elements and returning the changes


        return extracted;

    } finally {

        await page.close();
    }
}

// close browser safely
export async function closeBrowser(): Promise<void> {

    if (browser) {

        await browser.close();

        browser = null;

        console.log("Browser closed");
    }
}
