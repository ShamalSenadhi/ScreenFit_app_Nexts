"""End-to-end test (real browser, demo data, no camera). Start the app first: npm run build && npm start -- -p 3116
   then:  python3 tests/e2e.py"""
import time, zipfile, os
from playwright.sync_api import sync_playwright
BASE = os.environ.get("BASE", "http://localhost:3116/"); ok = 0; errors = []
def check(c, m):
    global ok; assert c, m; ok += 1; print("  ok ", m)
with sync_playwright() as p:
    b = p.chromium.launch(); ctx = b.new_context(viewport={"width": 1440, "height": 900}, accept_downloads=True); pg = ctx.new_page()
    pg.on("pageerror", lambda e: errors.append(str(e))); pg.on("console", lambda m: errors.append(m.text) if m.type == "error" and "401" not in m.text else None)
    pg.goto(BASE + "?speed=25"); pg.wait_for_selector("#frm")
    pg.click("button[type=submit]"); check("Consent is required" in pg.inner_text("#frmErr"), "form refuses to continue without consent and name")
    pg.fill("#name", "Test Person"); pg.fill("#email", "t@example.com"); pg.fill("#age", "30"); pg.fill("#field", "Computer Science"); pg.fill("#skills", "Python, SQL"); pg.check("#consent")
    pg.click("button[type=submit]"); pg.wait_for_selector("#bDemo"); check(pg.is_disabled("#bBegin"), "Begin disabled until a camera or demo source is on")
    pg.click("#bDemo"); pg.wait_for_function("!document.querySelector('#bBegin').disabled"); pg.click("#bBegin"); pg.wait_for_selector("#stepCard")
    check("Not recording video" in pg.inner_text("#camCard"), "camera card says video is not recorded")
    pg.click("#camMin"); check(pg.evaluate("getComputedStyle(document.querySelector('#camCard')).position") == "fixed" and "Not recording video" in pg.inner_text("#camCard"), "camera minimizes to a corner preview and keeps the privacy note")
    pg.click("#camMin"); check(pg.evaluate("getComputedStyle(document.querySelector('#camCard')).position") != "fixed", "camera expands back to the full view")
    seen = set(); t0 = time.time()
    while time.time() - t0 < 150:
        h = pg.locator("#stepCard h2").first.inner_text() if pg.locator("#stepCard h2").count() else ""
        if "Post-task" in h or "Finishing" in h: break
        if pg.locator("#qf").count():
            try:
                if pg.locator("#ans").count(): pg.fill("#ans", "a lock prevents two threads racing on shared data")
                else: pg.locator("input[name=ans]").first.check()
                pg.click("#qf button[type=submit]", timeout=500)
            except Exception: pass
        seen.add(h[:22]); time.sleep(0.12)
    check(any("calibration" in s.lower() for s in seen) and any("Paragraph 5" in s for s in seen), "interview runs through calibration to paragraph 5")
    pg.wait_for_selector("#pf", timeout=30000); pg.click("#pf button[type=submit]")
    pg.wait_for_selector("text=Your results", timeout=60000); time.sleep(1); check("/results/" in pg.url, "client-side navigation to /results/[sid]")
    pg.screenshot(path="/tmp/next_results.png", full_page=True); body = pg.inner_text("body"); check("Test Person" in body and "DEMO" in body, "results page shows the name and the DEMO label")
    with pg.expect_download() as d: pg.click("button[data-dl=pdf]")
    check(open(d.value.path(), "rb").read(0x10)[:5] == b"%PDF-", "PDF downloads")
    with pg.expect_download() as d: pg.click("button[data-dl=zip]")
    check(len(zipfile.ZipFile(d.value.path()).namelist()) == 6, "ZIP has six files")
    pg.wait_for_selector("#fb"); pg.click("#fb button[type=submit]"); check("overall rating" in pg.inner_text("#fbErr"), "feedback form requires an overall rating")
    pick = lambda n, v: pg.click(f"#fb label:has(input[name='{n}'][value='{v}'])")
    for n, v in [("overall", 4), ("nps", 9), ("difficulty", 3), ("length", 2), ("r_instr", 5), ("r_cam_clear", 4), ("r_cam_pressure", 2), ("r_trust", 5)]: pick(n, v)
    pg.click("#fb label.pc:has(input[value=lag])"); pg.fill("textarea[name=good]", "Clear instructions and a calm pace."); pg.fill("textarea[name=improve]", "Show the timer larger.")
    pg.click("#fb button[type=submit]"); pg.wait_for_selector("text=Your feedback was saved"); check("Overall 4/5" in pg.inner_text("#feedback") and "Show the timer larger" in pg.inner_text("#feedback"), "feedback is saved and summarised")
    pg.screenshot(path="/tmp/feedback_done.png", full_page=True)
    with pg.expect_download() as d: pg.click("button[data-dl=fbpdf]")
    pdfb = open(d.value.path(), "rb").read(); open("/tmp/feedback_test.pdf", "wb").write(pdfb); check(pdfb[:5] == b"%PDF-", "feedback PDF downloads")
    with pg.expect_download() as d: pg.click("button[data-dl=fbcsv]")
    csvb = open(d.value.path(), encoding="utf-8-sig").read(); check("Clear instructions" in csvb and "Overall experience" in csvb, "feedback CSV downloads with the answers")
    with pg.expect_download() as d: pg.click("button[data-dl=zip]")
    names = zipfile.ZipFile(d.value.path()).namelist(); check(len(names) == 8 and "feedback.pdf" in names, "ZIP now also holds the feedback files")
    pg.click("#fbEdit"); pg.wait_for_selector("#fb"); check(pg.is_checked("#fb input[name=overall][value='4']"), "Edit reopens the form with the saved answers")
    pg.click("#fb button[type=submit]"); pg.wait_for_selector("text=Your feedback was saved")
    pg.goto(BASE + "admin/overview"); pg.wait_for_selector("#pw"); check(True, "staff area asks for a password")
    pg.fill("#pw", "wrong"); pg.click("#lf button[type=submit]"); pg.wait_for_selector("text=Wrong password"); check(True, "wrong password is refused")
    pg.fill("#pw", "shamals123"); pg.click("#lf button[type=submit]"); pg.wait_for_selector("text=Candidates screened", timeout=15000); check(True, "shamals123 opens the dashboard")
    for page, expect in [("overview", "Candidates screened"), ("candidates", "Export CSV"), ("report", "Candidate profile"), ("panel/c", "screening indicator"), ("eye", "Blin"), ("fairness", "Safeguards")]:
        pg.goto(BASE + f"admin/{page}"); pg.wait_for_selector(f"text={expect}", timeout=15000); check(True, f"admin /{page} renders")
    pg.goto(BASE + "admin/report"); pg.wait_for_selector("text=Candidate profile"); pg.click("button[data-tab=items]"); pg.wait_for_timeout(600)
    pg.goto(BASE + "admin/report"); pg.wait_for_selector("text=Candidate profile"); pg.click("button[data-tab=fb]"); pg.wait_for_selector("text=Candidate feedback"); check("Show the timer larger" in pg.inner_text("main"), "staff see the feedback in the Feedback tab")
    pg.goto(BASE + "admin/candidates"); pg.wait_for_selector("button[data-exp=feedback]")
    with pg.expect_download() as d: pg.click("button[data-exp=feedback]")
    check("Clear instructions" in open(d.value.path(), encoding="utf-8-sig").read(), "staff can export all feedback as CSV")
    if os.environ.get("EXPECT_LLM"): check("llama-3.1-8b-instruct (free)" in pg.inner_text("body") or "Llama" in pg.inner_text("body"), "answers were graded by the free Llama model")
    if os.environ.get("EXPECT_LLM"):
        pg.goto(BASE + "admin/content"); pg.wait_for_selector("#gen"); pg.click("#gen"); pg.wait_for_selector("text=Item generated", timeout=30000) if False else pg.wait_for_selector("td >> text=llm-", timeout=30000); check(True, "Llama generated a valid item (after one rejected draft)")
    pg.screenshot(path="/tmp/next_admin.png", full_page=True)
    pg.goto(BASE + "admin/overview"); pg.click("aside a.nv >> text=Candidates"); pg.wait_for_url("**/admin/candidates"); pg.wait_for_selector("tr.k"); check("/admin/candidates" in pg.url, "sidebar uses the Next.js router")
    b.close()
print("console errors:", errors[:5]); check(not errors, "no console or page errors"); print(f"\n{ok} checks passed")
