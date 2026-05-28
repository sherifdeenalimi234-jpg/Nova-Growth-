import asyncio
from playwright.async_api import async_playwright
import os

async def run():
    async with async_playwright() as playwright:
        browser = await playwright.chromium.launch()
        page = await browser.new_page()
        path = os.path.abspath('index.html')
        await page.goto(f'file://{path}')

        # Skip intro & slides
        await page.wait_for_selector('#skip-intro')
        await page.click('#skip-intro')
        await page.wait_for_selector('#skip-slides')
        await page.click('#skip-slides')

        # Open Survey
        await page.wait_for_selector('.open-survey-btn')
        await page.click('.open-survey-btn')

        # Wait for modal to be visible
        await page.wait_for_selector('#survey-modal:not(.hidden)')

        # Step 1: Fill Info
        await page.fill('.survey-step.active input[name="fullName"]', 'Jules Engineer')
        await page.fill('.survey-step.active input[name="email"]', 'jules@nova.com')
        await page.fill('.survey-step.active input[name="location"]', 'Tech City')
        await page.click('.survey-step.active .next-step')

        # Step 2: Fill Energy
        await page.wait_for_selector('.survey-step.active[data-step="2"]')
        await page.select_option('.survey-step.active select[name="energySource"]', 'solar')
        await page.fill('.survey-step.active input[name="hours"]', '24')
        await page.click('.survey-step.active .next-step')

        # Step 3: Checkboxes
        await page.wait_for_selector('.survey-step.active[data-step="3"]')
        await page.check('input[value="lighting"]')
        await page.check('input[value="charging"]')
        await page.check('input[value="yes"]')
        await page.click('.survey-step.active .next-step')

        # Step 4: Submit
        await page.wait_for_selector('.survey-step.active[data-step="4"]')
        await page.fill('textarea[name="comments"]', 'Future is bright!')
        await page.click('#submit-survey')

        # Success check
        await page.wait_for_selector('#survey-success:not(.hidden)')
        print("Survey submitted successfully")

        await page.screenshot(path='/home/jules/verification/screenshots/survey_success.png')
        await browser.close()

if __name__ == "__main__":
    asyncio.run(run())
