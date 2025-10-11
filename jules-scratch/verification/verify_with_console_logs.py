from playwright.sync_api import sync_playwright
import time

def run(playwright):
    browser = playwright.chromium.launch()
    page = browser.new_page()

    # Listen for console events and print them to stdout
    page.on("console", lambda msg: print(f"BROWSER CONSOLE: {msg.text}"))

    page.goto("http://localhost:3000/")
    time.sleep(10) # Wait for the app to load and potentially log errors
    page.screenshot(path="jules-scratch/verification/verification.png")
    browser.close()

with sync_playwright() as playwright:
    run(playwright)
