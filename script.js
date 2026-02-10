// --- FIREBASE INITIALIZATION ---
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBngz0PLbI435djJMoSA1j-5oQvrcBhhv0",
  authDomain: "resume-portfolio-ad60c.firebaseapp.com",
  projectId: "resume-portfolio-ad60c",
  storageBucket: "resume-portfolio-ad60c.firebasestorage.app",
  messagingSenderId: "747608762750",
  appId: "1:747608762750:web:68b1e3e35198a73c03ab2f",
  measurementId: "G-7KPR06VC51"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// --- FEATURE 1: DYNAMIC GITHUB API FETCH ---
async function fetchGithubData() {
    const user = "YOUR_GITHUB_ID"; 
    try {
        const response = await fetch(`https://api.github.com/users/${user}/repos?sort=updated`);
        const repos = await response.json();
        const container = document.getElementById('repo-container');
        
        container.innerHTML = repos.slice(0, 3).map(repo => `
            <div class="repo-item" onclick="window.open('${repo.html_url}', '_blank')">
                <strong>${repo.name}</strong>
                <p>⭐ ${repo.stargazers_count} | 🛠️ ${repo.language || 'Code'}</p>
            </div>
        `).join('');
    } catch (e) {
        console.error("API Error", e);
    }
}
fetchGithubData();

// --- FEATURE 3: SKILLS FILTER LOGIC ---
function filterSkills(type, element) {
    // UI Update
    document.querySelectorAll('.pill').forEach(btn => btn.classList.remove('active'));
    element.classList.add('active');

    // Filter Logic
    document.querySelectorAll('.skill-tag').forEach(tag => {
        tag.style.opacity = '0';
        setTimeout(() => {
            if (type === 'all' || tag.classList.contains(type)) {
                tag.style.display = 'inline-block';
                tag.style.opacity = '1';
            } else {
                tag.style.display = 'none';
            }
        }, 200);
    });
}

// --- FEATURE 2: DATABASE SYNC ---
document.getElementById('contactForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.querySelector('.glow-button');
    btn.innerHTML = "<i class='fas fa-spinner fa-spin'></i> Syncing...";

    try {
        await db.collection("inquiries").add({
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            text: document.getElementById('message').value,
            time: new Date()
        });
        btn.innerHTML = "Success!";
        btn.style.background = "#10b981";
        setTimeout(() => {
            btn.innerHTML = "Push to Cloud";
            btn.style.background = "var(--primary)";
            e.target.reset();
        }, 3000);
    } catch (err) {
        alert("DB Connection Error");
        btn.innerHTML = "Retry";
    }
});