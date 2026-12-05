# චාමින්ද රියදුරු පාසල | Chaminda Driving School – Polonnaruwa

Official static website for **චාමින්ද රියදුරු පාසල (Chaminda Driving School)**, Polonnaruwa, Sri Lanka.
Built with semantic **HTML5**, **CSS3**, and **Vanilla JavaScript** for fast loading, trilingual support (**සිංහල / English / தமிழ்**), Google SEO readiness, and **100% free hosting on GitHub Pages**.

---

## Project Structure

```text
├── index.html          # Main semantic HTML5 page with SEO, Open Graph & JSON-LD
├── style.css           # Responsive Navy Blue (#0B2545), White & Gold (#D4AF37) theme
├── packages.js         # CENTRAL EDITABLE FILE: Business config, endpoints & 7 packages
├── translations.js     # Complete Sinhala (default), English & Tamil translations
├── script.js           # Language switcher, dynamic packages, form validation & UI logic
├── sitemap.xml         # XML sitemap for Google Search Console
├── robots.txt          # Search crawler rules
├── images/             # Optimised local driving training photographs
└── README.md           # Setup, GitHub Pages & Google Search Console guide
```

---

## 1. Updating Packages, Phone Number & Form Endpoints

All business contact details and the **7 training packages** are controlled from one file: [`packages.js`](packages.js).

1. **Telephone, WhatsApp & Registration Google Form:**
   In `packages.js`, `SCHOOL_CONFIG` is configured with:
   ```js
   phone: "+94 76 896 4147",
   whatsappNumber: "94768964147",
   registrationFormUrl: "https://forms.gle/E9Xwk6su23GhfZMj8",
   ```
2. **Updating the 7 Training Packages:**
   In `packages.js`, edit the `TRAINING_PACKAGES` array (keep **exactly 7** packages, each with `description`, `prices` for *With Training* / *Without Training*, and `services` in Sinhala, English, and Tamil).
3. **Connecting Free Contact Form Backend (Formspree):**
   - Create a free account at [Formspree](https://formspree.io/).
   - Create a form for **Contact Enquiry** and paste its `https://formspree.io/f/xxxxxxx` URL into `SCHOOL_CONFIG.formEndpoints.contactEnquiry` in `packages.js`.
4. **Document Submission Security:**
   - **Never** store student NIC copies, birth certificates, or medical records publicly inside this GitHub repository.
   - Keep `documentSubmission: ""` disabled until you connect a secure, access-controlled external upload endpoint (e.g. a private form/upload service with encrypted storage and restricted access).

---

## 2. Free Hosting with GitHub Pages

### Step A: Create a GitHub Repository
1. Sign in to [GitHub](https://github.com/) (or create a free account).
2. Click **New repository** (`+` icon -> *New repository*).
3. Name the repository (for example: `chaminda-driving-school`).
4. Set visibility to **Public** (required for free GitHub Pages on standard accounts).
5. Click **Create repository**.

### Step B: Upload the Website Files
You can upload via GitHub web interface or Git CLI:

**Option 1 – Web Upload (Simplest):**
1. On your new repository page, click **uploading an existing file**.
2. Drag and drop all project files (`index.html`, `style.css`, `packages.js`, `translations.js`, `script.js`, `sitemap.xml`, `robots.txt`, and the `images/` folder).
3. Click **Commit changes**.

**Option 2 – Git CLI:**
```bash
git init
git add .
git commit -m "Initial launch of Chaminda Driving School website"
git branch -M main
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/chaminda-driving-school.git
git push -u origin main
```

### Step C: Enable GitHub Pages
1. Go to your repository on GitHub -> **Settings** -> **Pages** (in the left sidebar).
2. Under **Build and deployment** -> **Source**, choose **Deploy from a branch**.
3. Under **Branch**, select `main` and `/ (root)`, then click **Save**.
4. Wait 1–3 minutes and refresh the page. Your free live website URL will appear at the top:
   `https://YOUR-GITHUB-USERNAME.github.io/chaminda-driving-school/`

### Step D: Update Sitemap & Robots URLs
Once you know your live GitHub Pages URL:
1. Open [`sitemap.xml`](sitemap.xml) and replace `https://YOUR-GITHUB-USERNAME.github.io/chaminda-driving-school/` with your real URL.
2. Open [`robots.txt`](robots.txt) and update the `Sitemap:` URL.
3. Open [`index.html`](index.html) and update `<link rel="canonical" href="YOUR_LIVE_URL" />`.
4. Commit and push the changes.

---

## 3. Google Search Console Verification & Sitemap Submission

1. Open [Google Search Console](https://search.google.com/search-console/).
2. Click **Add property** and choose **URL prefix**.
3. Enter your exact GitHub Pages URL:
   `https://YOUR-GITHUB-USERNAME.github.io/chaminda-driving-school/`
4. Choose the **HTML tag** verification method and copy the `<meta name="google-site-verification" content="..." />` tag.
5. Paste that `<meta>` tag into the `<head>` of [`index.html`](index.html) (replacing the commented placeholder) and push the update to GitHub.
6. Wait 1–2 minutes for GitHub Pages to rebuild, then click **Verify** in Google Search Console.
7. Once verified, go to **Sitemaps** in the left menu of Google Search Console:
   - Enter `sitemap.xml` under *Add a new sitemap*.
   - Click **Submit**.
8. Use **URL Inspection** in Google Search Console on your homepage URL and click **Request Indexing** to speed up initial Google indexing.
