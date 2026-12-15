import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, doc, getDoc, updateDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// 1. CONFIGURATION FIREBASE
const firebaseConfig = {
    apiKey: "AIzaSyDZxZvRNzJHH7ctj-fTVzost89IHQW-B-A",
    authDomain: "liseuse-elci.firebaseapp.com",
    projectId: "liseuse-elci",
    storageBucket: "liseuse-elci.firebasestorage.app",
    messagingSenderId: "94982775602",
    appId: "1:94982775602:web:983d5fbbc6bee8eec2ad2b"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// 2. CATALOGUE DES DOCUMENTS (Ajouter ici vos futurs recueils !)
const CATALOG = [
    {
        id: "exercices",
        level: "Terminales C & D",
        title: "Recueil d'Exercices — Mathématiques",
        description: "132 pages d'exercices classés par chapitre selon le programme officiel.",
        folder: "pages-exercices",
        totalPages: 132,
        chapters: [
            { title: "Ch. 1 : Limites et continuité", page: 1 },
            { title: "Ch. 2 : Dérivabilité et étude de fonctions", page: 12 },
            { title: "Ch. 3 : Primitives", page: 25 },
            { title: "Ch. 4 : Fonctions logarithmes", page: 35 },
            { title: "Ch. 5 : Fonctions exponentielles", page: 48 },
            { title: "Ch. 6 : Suites numériques", page: 60 },
            { title: "Ch. 7 : Calcul intégral", page: 72 },
            { title: "Ch. 8 : Équations différentielles", page: 84 },
            { title: "Ch. 9 : Nombres complexes", page: 95 },
            { title: "Ch. 10 : Probabilités", page: 110 },
            { title: "Ch. 11 : Statistiques", page: 122 }
        ]
    },
    {
        id: "corriges",
        level: "Terminales C & D",
        title: "Recueil des Corrigés Détaillés — Maths",
        description: "327 pages de corrections rédigées étape par étape pour maîtriser chaque méthode.",
        folder: "pages-corriges",
        totalPages: 327,
        chapters: [
            { title: "Corrigés Ch. 1 : Limites et Continuité", page: 1 },
            { title: "Corrigés Ch. 2 : Dérivabilité et Étude de fonctions", page: 30 },
            { title: "Corrigés Ch. 3 : Primitives", page: 65 },
            { title: "Corrigés Ch. 4 : Fonctions Logarithmes", page: 90 },
            { title: "Corrigés Ch. 5 : Fonctions Exponentielles", page: 125 },
            { title: "Corrigés Ch. 6 : Suites Numériques", page: 160 },
            { title: "Corrigés Ch. 7 : Calcul Intégral", page: 195 },
            { title: "Corrigés Ch. 8 : Équations Différentielles", page: 225 },
            { title: "Corrigés Ch. 9 : Nombres Complexes", page: 255 },
            { title: "Corrigés Ch. 10 : Probabilités", page: 290 },
            { title: "Corrigés Ch. 11 : Statistiques", page: 312 }
        ]
    },
    {
        id: "physique-exercices",
        level: "Terminales C & D",
        title: "Recueil d'Exercices — Sciences Physiques",
        description: "171 pages d'exercices de Physique classés par chapitre selon le programme officiel.",
        folder: "pages-physique-exercices",
        totalPages: 171,
        chapters: [
            { title: "Ch. 1 : Cinématique du point matériel", page: 3 },
            { title: "Ch. 2 : Mouvement du centre d'inertie d'un solide", page: 19 },
            { title: "Ch. 3 : Interaction gravitationnelle", page: 37 },
            { title: "Ch. 4 : Mouvements dans les champs g et E uniformes", page: 50 },
            { title: "Ch. 5 : Oscillations mécaniques libres", page: 70 },
            { title: "Ch. 6 : Champ magnétique", page: 86 },
            { title: "Ch. 7 : Particule chargée dans un champ magnétique uniforme", page: 94 },
            { title: "Ch. 8 : Loi de Laplace", page: 105 },
            { title: "Ch. 9 : Auto-induction", page: 115 },
            { title: "Ch. 10 : Montages dérivateur et intégrateur", page: 124 },
            { title: "Ch. 11 : Oscillations électriques libres dans un circuit LC", page: 132 },
            { title: "Ch. 12 : Circuit RLC série en régime sinusoïdal forcé", page: 140 },
            { title: "Ch. 13 : Réactions nucléaires spontanées", page: 148 },
            { title: "Ch. 14 : Réactions nucléaires provoquées", page: 154 },
            { title: "Ch. 15 : Modèle ondulatoire de la lumière", page: 160 },
            { title: "Ch. 16 : Modèle corpusculaire de la lumière", page: 166 }
        ]
    },
    {
        id: "physique-corriges",
        level: "Terminales C & D",
        title: "Recueil des Corrigés Détaillés — Physique",
        description: "271 pages de corrections rédigées étape par étape pour maîtriser chaque méthode.",
        folder: "pages-physique-corriges",
        totalPages: 271,
        chapters: [
            { title: "Corrigés Ch. 1 : Cinématique du point matériel", page: 3 },
            { title: "Corrigés Ch. 2 : Mouvement du centre d'inertie d'un solide", page: 28 },
            { title: "Corrigés Ch. 3 : Interaction gravitationnelle", page: 54 },
            { title: "Corrigés Ch. 4 : Mouvements dans les champs g et E uniformes", page: 75 },
            { title: "Corrigés Ch. 5 : Oscillations mécaniques libres", page: 99 },
            { title: "Corrigés Ch. 6 : Champ magnétique", page: 123 },
            { title: "Corrigés Ch. 7 : Particule chargée dans un champ magnétique uniforme", page: 137 },
            { title: "Corrigés Ch. 8 : Loi de Laplace", page: 156 },
            { title: "Corrigés Ch. 9 : Auto-induction", page: 172 },
            { title: "Corrigés Ch. 10 : Montages dérivateur et intégrateur", page: 188 },
            { title: "Corrigés Ch. 11 : Oscillations électriques libres dans un circuit LC", page: 206 },
            { title: "Corrigés Ch. 12 : Circuit RLC série en régime sinusoïdal forcé", page: 220 },
            { title: "Corrigés Ch. 13 : Réactions nucléaires spontanées", page: 235 },
            { title: "Corrigés Ch. 14 : Réactions nucléaires provoquées", page: 245 },
            { title: "Corrigés Ch. 15 : Modèle ondulatoire de la lumière", page: 254 },
            { title: "Corrigés Ch. 16 : Modèle corpusculaire de la lumière", page: 263 }
        ]
    }
];

// 3. PROTECTIONS ANTI-CAPTURE ET PERTE DE FOCUS
const privacyShield = document.getElementById("privacy-shield");

window.addEventListener("blur", () => privacyShield.classList.remove("hidden"));
window.addEventListener("focus", () => privacyShield.classList.add("hidden"));
document.addEventListener("visibilitychange", () => {
    if (document.hidden) privacyShield.classList.remove("hidden");
    else privacyShield.classList.add("hidden");
});

document.addEventListener("keydown", (e) => {
    const key = e.key.toLowerCase();
    // Blocage Ctrl+P (Imprimer), Ctrl+S (Sauvegarder), Ctrl+U (Code source), F12 / Ctrl+Shift+I
    if ((e.ctrlKey || e.metaKey) && ["p", "s", "u"].includes(key)) {
        e.preventDefault();
    }
    if (e.key === "F12" || ((e.ctrlKey || e.metaKey) && e.shiftKey && ["i", "j", "c"].includes(key))) {
        e.preventDefault();
    }
    // Touche Impr. Écran : voile immédiat + vidage presse-papier
    if (e.key === "PrintScreen") {
        privacyShield.classList.remove("hidden");
        if (navigator.clipboard) navigator.clipboard.writeText("");
        setTimeout(() => privacyShield.classList.add("hidden"), 1500);
    }
});

// 4. GESTION DU PORTEFEUILLE D'ACCÈS LOCAL (MULTI-CODES)
const STORAGE_KEY = "elci_library_wallet_v1";
let wallet = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{"codes":[]}');
let activeDoc = null;
let currentPage = 1;

function saveWallet() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(wallet));
}

function getUnlockedDocsMap() {
    const map = {};
    for (const entry of wallet.codes) {
        if (entry.revoked) continue;
        if (entry.accessExercices) map["exercices"] = entry;
        if (entry.accessCorriges) map["corriges"] = entry;
        if (Array.isArray(entry.unlockedDocs)) {
            entry.unlockedDocs.forEach(docId => { map[docId] = entry; });
        }
        if (entry.allAccess) {
            CATALOG.forEach(d => { map[d.id] = entry; });
        }
    }
    return map;
}

// 5. SYNCHRONISATION EN ARRIÈRE-PLAN (VÉRIFICATION RÉVOCATION)
async function syncWalletWithFirebase() {
    for (const entry of wallet.codes) {
        try {
            const snap = await getDoc(doc(db, "codes", entry.code));
            if (!snap.exists() || snap.data().revoked === true) {
                entry.revoked = true;
            }
        } catch (err) {
            console.warn("Vérification réseau différée.");
        }
    }
    saveWallet();
    renderCatalog();
}

// 6. RENDU DU CATALOGUE
const catalogGrid = document.getElementById("catalog-grid");
const userBadge = document.getElementById("user-badge");

function renderCatalog() {
    const unlockedMap = getUnlockedDocsMap();
    const validEntry = wallet.codes.find(c => !c.revoked);

    if (validEntry) {
        userBadge.textContent = validEntry.clientName;
        userBadge.classList.remove("hidden");
    } else {
        userBadge.classList.add("hidden");
    }

    catalogGrid.innerHTML = "";
    CATALOG.forEach(item => {
        const accessEntry = unlockedMap[item.id];
        const isUnlocked = Boolean(accessEntry);

        const card = document.createElement("div");
        card.className = `doc-card ${isUnlocked ? "unlocked" : "locked"}`;
        card.innerHTML = `
            <div>
                <span class="level-tag">${item.level}</span>
                <h3>${item.title}</h3>
                <p class="doc-meta">${item.description}</p>
            </div>
            <button class="card-btn ${isUnlocked ? "open" : "unlock"}">
                ${isUnlocked ? "📖 Ouvrir le document" : "🔒 Débloquer avec un code"}
            </button>
        `;

        card.querySelector("button").addEventListener("click", () => {
            if (isUnlocked) {
                openReader(item, accessEntry);
            } else {
                openAuthModal();
            }
        });

        catalogGrid.appendChild(card);
    });
}

// 7. MODAL D'ACTIVATION DE CODE
const authModal = document.getElementById("auth-modal");
const codeInput = document.getElementById("access-code-input");
const activateBtn = document.getElementById("activate-btn");
const errorMsg = document.getElementById("error-msg");

function openAuthModal() {
    errorMsg.textContent = "";
    codeInput.value = "";
    authModal.classList.remove("hidden");
    codeInput.focus();
}

document.getElementById("open-code-modal-btn").addEventListener("click", openAuthModal);
document.getElementById("close-modal-btn").addEventListener("click", () => authModal.classList.add("hidden"));

activateBtn.addEventListener("click", async () => {
    const rawCode = codeInput.value.trim().toUpperCase();
    if (!rawCode) {
        errorMsg.textContent = "Veuillez saisir votre code d'accès.";
        return;
    }

    activateBtn.disabled = true;
    activateBtn.textContent = "Vérification...";
    errorMsg.textContent = "";

    try {
        const codeRef = doc(db, "codes", rawCode);
        const snap = await getDoc(codeRef);

        if (!snap.exists()) {
            errorMsg.textContent = "Code invalide. Vérifiez l'orthographe.";
        } else {
            const data = snap.data();
            if (data.revoked) {
                errorMsg.textContent = "Ce code a été désactivé par l'administrateur.";
            } else if (data.activated && !wallet.codes.some(c => c.code === rawCode)) {
                errorMsg.textContent = "Accès refusé : ce code est déjà verrouillé sur un autre appareil.";
            } else {
                if (!data.activated) {
                    await updateDoc(codeRef, {
                        activated: true,
                        activatedAt: new Date().toISOString()
                    });
                }
                wallet.codes = wallet.codes.filter(c => c.code !== rawCode);
                wallet.codes.push({
                    code: rawCode,
                    clientName: data.clientName || "Élève ELCI",
                    clientPhone: data.clientPhone || "",
                    revoked: false,
                    accessExercices: Boolean(data.accessExercices),
                    accessCorriges: Boolean(data.accessCorriges),
                    unlockedDocs: data.unlockedDocs || [],
                    allAccess: Boolean(data.allAccess)
                });
                saveWallet();
                authModal.classList.add("hidden");
                renderCatalog();
            }
        }
    } catch (err) {
        errorMsg.textContent = "Erreur de connexion. Vérifiez votre réseau internet.";
    } finally {
        activateBtn.disabled = false;
        activateBtn.textContent = "Débloquer mes documents";
    }
});

// 8. LISEUSE SÉCURISÉE & MULTI-FILIGRANE
const catalogView = document.getElementById("catalog-view");
const readerView = document.getElementById("reader-view");
const chapterSelect = document.getElementById("chapter-select");
const pageImage = document.getElementById("page-image");
const pageInput = document.getElementById("page-input");
const totalPagesSpan = document.getElementById("total-pages");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const watermarkLayer = document.getElementById("watermark-layer");

function openReader(docItem, accessEntry) {
    activeDoc = docItem;
    currentPage = 1;

    document.getElementById("current-doc-title").textContent = docItem.title;
    totalPagesSpan.textContent = docItem.totalPages;
    pageInput.max = docItem.totalPages;

    // Génération du multi-filigrane répété (4 lignes)
    const wmText = `École en ligne C.I. • ${accessEntry.clientName} (${accessEntry.clientPhone}) • ${accessEntry.code}`;
    watermarkLayer.innerHTML = Array(4).fill(`<div class="wm-item">${wmText}</div>`).join("");

    // Chapitres
    chapterSelect.innerHTML = "";
    docItem.chapters.forEach(ch => {
        const opt = document.createElement("option");
        opt.value = ch.page;
        opt.textContent = `${ch.title} (p. ${ch.page})`;
        chapterSelect.appendChild(opt);
    });

    catalogView.classList.add("hidden");
    readerView.classList.remove("hidden");
    loadPage(1);
}

function loadPage(num) {
    if (!activeDoc) return;
    currentPage = Math.max(1, Math.min(num, activeDoc.totalPages));
    const padded = String(currentPage).padStart(3, "0");
    pageImage.src = `${activeDoc.folder}/page_${padded}.jpg`;
    pageInput.value = currentPage;
    prevBtn.disabled = currentPage <= 1;
    nextBtn.disabled = currentPage >= activeDoc.totalPages;
    document.getElementById("viewer-area").scrollTop = 0;
}

document.getElementById("back-catalog-btn").addEventListener("click", () => {
    readerView.classList.add("hidden");
    catalogView.classList.remove("hidden");
    activeDoc = null;
});

prevBtn.addEventListener("click", () => loadPage(currentPage - 1));
nextBtn.addEventListener("click", () => loadPage(currentPage + 1));
chapterSelect.addEventListener("change", (e) => loadPage(parseInt(e.target.value, 10)));
pageInput.addEventListener("change", (e) => loadPage(parseInt(e.target.value, 10) || 1));

// 9. DÉTECTION NAVIGATEUR INTÉGRÉ (WHATSAPP / FACEBOOK / INSTAGRAM)
const ua = navigator.userAgent || navigator.vendor || window.opera;
const isInAppBrowser = /FBAN|FBAV|Instagram|WhatsApp|Line|Snapchat/i.test(ua);
if (isInAppBrowser) {
    document.getElementById("inapp-warning").classList.remove("hidden");
}

// Initialisation
renderCatalog();
syncWalletWithFirebase();