import asyncio
from playwright.async_api import async_playwright
import os

async def run():
    async with async_playwright() as playwright:
        browser = await playwright.chromium.launch()
        page = await browser.new_page()
        path = os.path.abspath('index.html')
        await page.goto(f'file://{path}')

        # Skip intro
        await page.wait_for_selector('#skip-intro')
        await page.click('#skip-intro')

        # Skip slides
        await page.wait_for_selector('#skip-slides')
        await page.click('#skip-slides')

        # Wait for main content
        await page.wait_for_selector('#main-content')

        # Check sections
        sections = ['#home', '#about', '#stats', '#projects', '#gallery', '#timeline']
        for section in sections:
            is_visible = await page.is_visible(section)
            print(f"Section {section} visible: {is_visible}")

        # Check projects grid
        await page.wait_for_selector('.project-card')
        project_count = await page.locator('.project-card').count()
        print(f"Project cards found: {project_count}")

        # Check Mobile Drawer Trigger
        await page.set_viewport_size({"width": 375, "height": 667})
        await page.click('#btn-open-menu')
        await page.wait_for_timeout(500) # wait for animation
        drawer_visible = await page.evaluate("() => document.getElementById('menu-drawer').classList.contains('active')")
        print(f"Menu drawer active on mobile: {drawer_visible}")

        await page.screenshot(path='/home/jules/verification/screenshots/homepage_final.png', full_page=True)
        await browser.close()

if __name__ == "__main__":
    asyncio.run(run())
