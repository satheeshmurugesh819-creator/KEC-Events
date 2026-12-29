import sys
import time
from playwright.sync_api import sync_playwright

CHROME_PATH = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
SCREENSHOT_DIR = r"D:\College Event\KEC_College_Events_Submission\screenshots"

def run():
    with sync_playwright() as p:
        print("Launching browser...")
        browser = p.chromium.launch(
            executable_path=CHROME_PATH,
            headless=True,
            args=["--disable-gpu", "--no-sandbox"]
        )
        context = browser.new_context(viewport={"width": 1280, "height": 800})
        page = context.new_page()

        # 1. Admin Login
        print("Testing Admin Login...")
        page.goto("http://localhost:5173/admin/login")
        page.wait_for_selector('input[type="email"]')
        page.screenshot(path=f"{SCREENSHOT_DIR}\\admin_login.png")
        print("Captured admin_login.png")

        # Fill credentials
        page.fill('input[type="email"]', "admin@kec.ac.in")
        page.fill('input[type="password"]', "Kec@Admin2026#Secure")
        page.click('button[type="submit"]')

        # Wait for navigation to dashboard
        page.wait_for_url("**/admin/dashboard", timeout=15000)
        time.sleep(2)
        page.screenshot(path=f"{SCREENSHOT_DIR}\\admin_dashboard.png")
        print("Captured admin_dashboard.png")

        # 2. Admin Events
        page.goto("http://localhost:5173/admin/events")
        time.sleep(2)
        page.screenshot(path=f"{SCREENSHOT_DIR}\\admin_events.png")
        print("Captured admin_events.png")

        # 3. Admin Announcements
        page.goto("http://localhost:5173/admin/announcements")
        time.sleep(2)
        page.screenshot(path=f"{SCREENSHOT_DIR}\\admin_announcements.png")
        print("Captured admin_announcements.png")

        # 4. Admin Campus Updates
        page.goto("http://localhost:5173/admin/campus-updates")
        time.sleep(2)
        page.screenshot(path=f"{SCREENSHOT_DIR}\\admin_campus_updates.png")
        print("Captured admin_campus_updates.png")

        # 5. Admin Students
        page.goto("http://localhost:5173/admin/students")
        time.sleep(2)
        page.screenshot(path=f"{SCREENSHOT_DIR}\\admin_students.png")
        print("Captured admin_students.png")

        # Extract student list if any
        student_elements = page.query_selector_all("tbody tr")
        print(f"Found {len(student_elements)} student rows in table")
        sample_ht = None
        if len(student_elements) > 0:
            sample_ht = page.inner_text("tbody tr:first-child td:nth-child(2)").split()[0]
            print(f"First student Hall Ticket: {sample_ht}")

        # 6. Admin Settings
        page.goto("http://localhost:5173/admin/settings")
        time.sleep(2)
        page.screenshot(path=f"{SCREENSHOT_DIR}\\admin_settings.png")
        print("Captured admin_settings.png")

        # 7. Admin Gallery
        page.goto("http://localhost:5173/admin/gallery")
        time.sleep(2)
        page.screenshot(path=f"{SCREENSHOT_DIR}\\admin_gallery.png")
        print("Captured admin_gallery.png")

        # 8. Admin Contacts
        page.goto("http://localhost:5173/admin/contacts")
        time.sleep(2)
        page.screenshot(path=f"{SCREENSHOT_DIR}\\admin_contacts.png")
        print("Captured admin_contacts.png")

        # Now test student portal
        print("\n--- Testing Student Portal ---")
        student_context = browser.new_context(viewport={"width": 1280, "height": 800})
        spage = student_context.new_page()

        spage.goto("http://localhost:5173/student/login")
        spage.wait_for_selector('input#student-hall')
        spage.screenshot(path=f"{SCREENSHOT_DIR}\\student_login.png")
        print("Captured student_login.png")

        if sample_ht:
            print(f"Attempting student sign-in with {sample_ht}...")
            spage.fill('input#student-hall', sample_ht)
            spage.click('button[type="submit"]')
            try:
                spage.wait_for_url("http://localhost:5173/", timeout=15000)
                time.sleep(2)
                spage.screenshot(path=f"{SCREENSHOT_DIR}\\home_page.png")
                print("Captured home_page.png")

                # Events Page
                spage.goto("http://localhost:5173/events")
                time.sleep(2)
                spage.screenshot(path=f"{SCREENSHOT_DIR}\\events_page.png")
                print("Captured events_page.png")

                # Event Details
                first_event_link = spage.query_selector('a[href^="/events/"]')
                if first_event_link:
                    href = first_event_link.get_attribute("href")
                    spage.goto(f"http://localhost:5173{href}")
                    time.sleep(2)
                    spage.screenshot(path=f"{SCREENSHOT_DIR}\\event_details_page.png")
                    print("Captured event_details_page.png")

                # Announcements
                spage.goto("http://localhost:5173/announcements")
                time.sleep(2)
                spage.screenshot(path=f"{SCREENSHOT_DIR}\\announcements_page.png")
                print("Captured announcements_page.png")

                # Campus Updates
                spage.goto("http://localhost:5173/campus-updates")
                time.sleep(2)
                spage.screenshot(path=f"{SCREENSHOT_DIR}\\campus_updates_page.png")
                print("Captured campus_updates_page.png")

                # Results
                spage.goto("http://localhost:5173/results")
                time.sleep(2)
                spage.screenshot(path=f"{SCREENSHOT_DIR}\\results_page.png")
                print("Captured results_page.png")

                # Gallery
                spage.goto("http://localhost:5173/gallery")
                time.sleep(2)
                spage.screenshot(path=f"{SCREENSHOT_DIR}\\gallery_page.png")
                print("Captured gallery_page.png")

                # Contact
                spage.goto("http://localhost:5173/contact")
                time.sleep(2)
                spage.screenshot(path=f"{SCREENSHOT_DIR}\\contact_page.png")
                print("Captured contact_page.png")

                # About
                spage.goto("http://localhost:5173/about")
                time.sleep(2)
                spage.screenshot(path=f"{SCREENSHOT_DIR}\\about_page.png")
                print("Captured about_page.png")

            except Exception as e:
                print(f"Student login wait failed or error: {e}")
        else:
            print("No student HT found in roster table.")

        browser.close()
        print("All test capture tasks finished!")

if __name__ == "__main__":
    run()
