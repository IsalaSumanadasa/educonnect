# EduConnect — Complete Build Guide
## Everything you need to go from files → live website

---

## YOUR FILE STRUCTURE

Put all files exactly like this on your computer:

```
educonnect/
├── index.html              ← Homepage
├── css/
│   └── style.css           ← All styling
├── js/
│   └── main.js             ← Homepage JavaScript
└── pages/
    ├── classes.html         ← Browse & filter page
    ├── class-detail.html   ← Individual class page
    ├── auth.html           ← Login & Sign Up page
    └── dashboard.html      ← School dashboard
```

---

## STEP 1 — SEE IT LIVE IN VS CODE (Do this first!)

1. Download VS Code from: **https://code.visualstudio.com**
2. Open VS Code → File → Open Folder → select your `educonnect` folder
3. Click the **Extensions** icon on the left sidebar (looks like 4 squares)
4. Search for **"Live Server"** → click Install
5. Right-click `index.html` in the file explorer → **"Open with Live Server"**
6. Your browser will open at `http://127.0.0.1:5500` — this is your live site!

> 💡 Every time you save a file, the browser refreshes automatically.

---

## STEP 2 — WHAT EACH PAGE DOES

| Page | File | What it does |
|------|------|-------------|
| Homepage | `index.html` | Hero search, categories, featured classes, testimonials |
| Browse Classes | `pages/classes.html` | Filter by category, location, price, rating |
| Class Detail | `pages/class-detail.html` | Full info, reviews, enroll button, modal form |
| Login / Signup | `pages/auth.html` | Parent & school login, role selection |
| School Dashboard | `pages/dashboard.html` | Add classes, manage enrollments, view stats |

---

## STEP 3 — CONNECT THE PAGES (Update your nav links)

In `index.html`, find the nav links and update them:

```html
<div class="nav-links">
  <a href="pages/classes.html">Browse Classes</a>
  <a href="#">For Schools</a>
  <a href="pages/auth.html">Login</a>
  <a href="pages/auth.html" class="btn-nav">Sign Up Free</a>
</div>
```

Also update the "For Schools" link to point to the dashboard:
```html
<a href="pages/dashboard.html">For Schools</a>
```

---

## STEP 4 — ADD YOUR REAL CLASSES (Edit the data)

In `js/main.js`, find the `featuredClasses` array and replace the sample data with real classes:

```javascript
const featuredClasses = [
  {
    id: 1,
    title: "YOUR CLASS NAME HERE",       // e.g. "A/L Chemistry"
    teacher: "TEACHER NAME",             // e.g. "Mr. D. Silva"
    location: "LOCATION",               // e.g. "Kandy" or "Online"
    rating: 4.8,                        // Rating out of 5
    reviews: 12,                        // Number of reviews
    price: "LKR 3,000",                 // Monthly price
    age: "Grade 12-13",                 // Target age/grade
    category: "academic",              // academic/arts/sports/language/tech
    color: "#0D9488"                    // Header color (hex code)
  },
  // Add more classes here...
];
```

Do the same in `pages/classes.html` — find the `allClasses` array at the bottom.

---

## STEP 5 — CUSTOMIZE YOUR BRANDING

### Change the app name:
Search and replace `EduConnect` with your actual app name everywhere.

### Change colors:
Open `css/style.css` and edit these at the top:

```css
:root {
  --teal: #0D9488;     /* Main accent color — change to your brand color */
  --navy: #0F2044;     /* Dark color used for headers */
  --gold: #F59E0B;     /* Secondary accent */
}
```

### Change fonts:
In the `<head>` of each HTML file, replace the Google Fonts link with any font from **fonts.google.com**

---

## STEP 6 — SET UP SUPABASE (Free backend — no server needed!)

This is what makes the app real. Supabase gives you a free database, login system, and API.

### 6a. Create your free account:
1. Go to **https://supabase.com**
2. Click "Start for free" → Sign up with GitHub or email
3. Click "New Project"
4. Name it `educonnect` → choose a password → select region: **Singapore** (closest to Sri Lanka)
5. Wait 2 minutes for it to set up

### 6b. Create your database tables:
Go to **SQL Editor** in Supabase and paste this:

```sql
-- Classes table
CREATE TABLE classes (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text NOT NULL,
  teacher text,
  location text,
  category text,
  price integer,
  age_group text,
  description text,
  rating decimal DEFAULT 0,
  review_count integer DEFAULT 0,
  max_students integer DEFAULT 15,
  enrolled_count integer DEFAULT 0,
  school_id uuid,
  color text DEFAULT '#0D9488',
  created_at timestamp DEFAULT now()
);

-- Enrollments table
CREATE TABLE enrollments (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  class_id uuid REFERENCES classes(id),
  parent_name text,
  parent_phone text,
  parent_email text,
  child_name text,
  schedule text,
  status text DEFAULT 'pending',
  created_at timestamp DEFAULT now()
);

-- Reviews table
CREATE TABLE reviews (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  class_id uuid REFERENCES classes(id),
  reviewer_name text,
  rating integer,
  review_text text,
  created_at timestamp DEFAULT now()
);
```

Click **Run** — your database is ready!

### 6c. Get your API keys:
1. Go to **Settings → API** in your Supabase project
2. Copy your **Project URL** and **anon public** key
3. Create a file called `js/supabase.js` in your project and paste:

```javascript
const SUPABASE_URL = 'YOUR_PROJECT_URL_HERE';
const SUPABASE_KEY = 'YOUR_ANON_KEY_HERE';

import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';
export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
```

### 6d. Add the Supabase script to your HTML files:
In the `<head>` of each HTML file, add:
```html
<script type="module" src="../js/supabase.js"></script>
```

---

## STEP 7 — MAKE LOGIN WORK WITH SUPABASE

Replace the `handleLogin()` function in `pages/auth.html` with:

```javascript
async function handleLogin() {
  const email = document.querySelector('#loginForm input[type="email"]').value;
  const password = document.querySelector('#loginForm input[type="password"]').value;

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    alert('Login failed: ' + error.message);
  } else {
    window.location.href = 'dashboard.html';
  }
}
```

Replace `handleSignup()` with:
```javascript
async function handleSignup() {
  const email = document.querySelector('#signupForm input[type="email"]').value;
  const password = document.querySelector('#signupForm input[type="password"]').value;
  const firstName = document.querySelector('#signupForm input[placeholder="Dilani"]').value;

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { first_name: firstName } }
  });

  if (error) {
    alert('Signup failed: ' + error.message);
  } else {
    alert('Account created! Check your email to verify.');
  }
}
```

---

## STEP 8 — LOAD REAL CLASSES FROM DATABASE

Replace the `renderFeaturedClasses()` function in `js/main.js` with:

```javascript
async function renderFeaturedClasses() {
  const container = document.getElementById('featuredClasses');
  container.innerHTML = '<p style="color:var(--muted);padding:2rem">Loading classes...</p>';

  const { data: classes, error } = await supabase
    .from('classes')
    .select('*')
    .order('rating', { ascending: false })
    .limit(6);

  if (error || !classes.length) {
    container.innerHTML = '<p>No classes found.</p>';
    return;
  }

  container.innerHTML = classes.map(cls => `
    <div class="class-card" onclick="window.location='pages/class-detail.html?id=${cls.id}'">
      <div class="class-card-top" style="background:${cls.color}">
        <span>${cls.age_group}</span>
        <span>⭐ ${cls.rating}</span>
      </div>
      <div class="class-card-body">
        <div class="class-card-title">${cls.title}</div>
        <div class="class-card-teacher">👨‍🏫 ${cls.teacher}</div>
        <div class="class-card-meta"><span>📍 ${cls.location}</span></div>
        <div class="class-card-footer">
          <div class="class-price">LKR ${cls.price.toLocaleString()}/mo</div>
          <button class="class-enroll">Enroll Now</button>
        </div>
      </div>
    </div>
  `).join('');
}
```

---

## STEP 9 — DEPLOY YOUR WEBSITE ONLINE (Free!)

1. Go to **https://github.com** → create a free account
2. Create a new repository called `educonnect`
3. Upload all your files there
4. Go to **https://vercel.com** → Sign up with GitHub
5. Click "New Project" → Import your `educonnect` repository
6. Click **Deploy**
7. In 60 seconds, your site is live at `yourname.vercel.app` 🎉

To use a custom domain like `educonnect.lk`:
- Buy a `.lk` domain from **https://www.nic.lk** (~LKR 3,000/year)
- In Vercel → Settings → Domains → add your domain
- Follow the DNS instructions

---

## STEP 10 — ADDING PAYMENTS (When you're ready)

For Sri Lanka, the best options are:

### PayHere (most popular in Sri Lanka):
1. Register at **https://www.payhere.lk**
2. They support cards, bank transfers, and Lanka QR
3. Add their checkout script to your enrollment modal
4. They take ~2.5% per transaction

### Manual payment flow for now:
Keep the current modal — when someone enrolls, they get a message saying "we'll contact you for payment." This works fine at the start.

---

## QUICK REFERENCE — COMMON CHANGES

| What you want to change | Where to find it |
|------------------------|-----------------|
| App name | Search "EduConnect" in all files |
| Main color | `css/style.css` → `--teal:` |
| Class listings | `js/main.js` → `featuredClasses` array |
| Categories | `index.html` → `.categories-grid` section |
| Testimonials | `index.html` → `.testimonials-grid` section |
| Footer links | `index.html` → `.footer` section |
| Contact info | `index.html` → footer |

---

## NEED HELP?

When something breaks, read the error message in your browser:
1. Press **F12** in Chrome/Firefox
2. Click the **Console** tab
3. Red text = the error — copy it and ask me!

**Common issues:**
- File not found → check your folder structure matches exactly
- Page looks unstyled → check the path to `style.css` is correct (`../css/style.css` in pages folder)
- JavaScript not working → check browser console for errors

---

*Built with HTML, CSS, JavaScript + Supabase backend*
*Next steps: mobile app with React Native (we can do this after the website is working!)*
