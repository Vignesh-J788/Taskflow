# TaskFlow 📋

A beautiful, full-featured task management web app with:
- 🔐 Login & Register (per-user accounts)
- ✅ Task list with categories, priority levels & time slots
- 📅 31-Day habit tracker grid with streak counting
- 💾 Data stored in localStorage (no backend needed to get started)
- 📱 Responsive design

---

## 🗂 Project Structure

```
taskflow/
├── index.html        ← Login / Register page
├── app.html          ← Main dashboard
├── css/
│   └── style.css     ← All styles
├── js/
│   ├── auth.js       ← Login/Register logic
│   ├── storage.js    ← localStorage helpers (swap for Firebase here)
│   ├── tasks.js      ← Task CRUD & rendering
│   ├── tracker.js    ← 31-day tracker grid
│   └── app.js        ← App init, routing, session guard
└── README.md
```

---

## 🚀 Getting Started

### Option 1 — Open locally
Just open `index.html` in your browser. No server needed.

### Option 2 — GitHub Pages (free hosting)
1. Push this repo to GitHub
2. Go to **Settings → Pages**
3. Set source to `main` branch, root `/`
4. Your app will be live at `https://YOUR_USERNAME.github.io/taskflow`

---

## 🔥 Upgrading to Firebase (Real Backend)

Replace the functions in `js/storage.js` with Firebase calls:

### 1. Install Firebase
```html
<script type="module">
  import { initializeApp } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js";
  import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-auth.js";
  import { getFirestore, doc, setDoc, getDoc, collection, getDocs } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-firestore.js";

  const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
  };

  const app  = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db   = getFirestore(app);
</script>
```

### 2. Replace storage.js functions
```js
// Save a task
async function saveTasks(tasks) {
  const uid = auth.currentUser.uid;
  await setDoc(doc(db, "users", uid), { tasks });
}

// Load tasks
async function getTasks() {
  const uid  = auth.currentUser.uid;
  const snap = await getDoc(doc(db, "users", uid));
  return snap.exists() ? snap.data().tasks : [];
}
```

---

## 📦 Pushing to GitHub

```bash
# 1. Initialise git
git init

# 2. Add all files
git add .

# 3. Commit
git commit -m "Initial commit — TaskFlow app"

# 4. Connect to your GitHub repo
git remote add origin https://github.com/YOUR_USERNAME/taskflow.git

# 5. Push
git branch -M main
git push -u origin main
```

---

## ✨ Features

| Feature | Description |
|---|---|
| Auth | Register & sign in per user |
| Tasks | Add, complete, delete tasks |
| Categories | Work, Personal, Health, Other |
| Priority | High / Medium / Low with colour coding |
| Time Slots | Set from–to time for each task |
| 31-Day Grid | Tick each day per task, track streaks |
| Month Nav | Browse previous & future months |
| Persistent | All data saved per user in localStorage |

---

## 🛠 Tech Stack

- **HTML5** — semantic structure
- **CSS3** — custom properties, grid, flexbox
- **Vanilla JavaScript** — no frameworks needed
- **localStorage** — client-side persistence

---

Made with ♥ using TaskFlow
