import asyncio
from playwright.async_api import async_playwright
import os

async def run():
    async with async_playwright() as playwright:
        browser = await playwright.chromium.launch()
        page = await browser.new_page()

        # 1. Test Login Security (Redirect)
        admin_path = os.path.abspath('admin.html')
        await page.goto(f'file://{admin_path}')
        await page.wait_for_timeout(500)
        if 'login.html' in page.url:
            print("Security Check: Unauthorized access redirected to login.")

        # 2. Perform Login
        login_path = os.path.abspath('login.html')
        await page.goto(f'file://{login_path}')
        await page.fill('#username', 'Sherifdeen Alimi')
        await page.fill('#password', 'Artless')
        await page.click('button[type="submit"]')

        # 3. Verify Dashboard
        await page.wait_for_selector('.main-dash')
        print("Login Success: Dashboard loaded.")

        # 4. Check Analytics
        await page.wait_for_selector('#sectorChart')
        print("Dashboard Verification: Analytics chart visible.")

        await page.screenshot(path='/home/jules/verification/screenshots/admin_dashboard.png')
        await browser.close()

if __name__ == "__main__":
    asyncio.run(run())
