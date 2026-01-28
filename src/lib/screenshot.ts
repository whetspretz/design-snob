import { chromium, type Browser } from 'playwright'

let browser: Browser | null = null

async function getBrowser(): Promise<Browser> {
  if (!browser) {
    browser = await chromium.launch({
      headless: true,
    })
  }
  return browser
}

export async function captureScreenshot(url: string): Promise<Buffer> {
  const browserInstance = await getBrowser()

  const context = await browserInstance.newContext({
    viewport: { width: 1280, height: 800 },
    deviceScaleFactor: 1, // Use 1x scale to reduce file size
  })

  const page = await context.newPage()

  try {
    // Navigate with timeout
    await page.goto(url, {
      waitUntil: 'networkidle',
      timeout: 30000,
    })

    // Wait a bit for any lazy-loaded content
    await page.waitForTimeout(1000)

    // Capture viewport screenshot as JPEG for smaller file size
    // JPEG with quality 80 is typically under 500KB
    const screenshot = await page.screenshot({
      type: 'jpeg',
      quality: 80,
      fullPage: false,
    })

    // Check if still too large (Claude limit is 5MB)
    const MAX_SIZE = 4 * 1024 * 1024 // 4MB to be safe
    if (screenshot.length > MAX_SIZE) {
      // Retake with lower quality
      const smallerScreenshot = await page.screenshot({
        type: 'jpeg',
        quality: 50,
        fullPage: false,
      })
      return smallerScreenshot
    }

    return screenshot
  } finally {
    await context.close()
  }
}

export async function closeBrowser(): Promise<void> {
  if (browser) {
    await browser.close()
    browser = null
  }
}
