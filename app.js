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

// CONFIGURATION DES DEUX DOCUMENTS
const DOCS_CONFIG = {
    exercices: {
        folder: "pages-exercices",
        totalPages: 132,
        chapters: [
            { title: "Ch. 1 : Limites et continuité", page: 1 },
            { title: "Ch. 2 : Probabilités conditionnelles", page: 14 },
            { title: "Ch. 3 : Dérivabilité et études de fonctions", page: 28 },
            { title: "Ch. 4 : Primitives et intégrales", page: 45 },
            { title: "Ch. 5 : Fonctions logarithme népérien", page: 61 },
            { title: "Ch. 6 : Nombres complexes", page: 76 },
            { title: "Ch. 7 : Fonctions exponentielles et puissances", page: 86 },
            { title: "Ch. 8 : Nombres complexes et transformations", page: 103 },
            { title: "Ch. 9 : Suites numériques", page: 109 },
            { title: "Ch. 10 : Statistiques à deux variables", page: 119 },
            { title: "Ch. 11 : Équations différentielles", page: 126 }
        ]
    },
    corriges: {
        folder: "pages-corriges",
        totalPages: 327,
        chapters: [
            { title: "Corrigés Ch. 1 : Limites et Continuité", page: 1 },
            { title: "Corrigés Ch. 2 : Probabilités Conditionnelles", page: 47 },
            { title: "Corrigés Ch. 3 : Dérivabilité et Études de fonctions", page: 73 },
            { title: "Corrigés Ch. 4 : Primitives et Intégrales", page: 138 },
            { title: "Corrigés Ch. 5 : Fonctions Logarithme Népérien", page: 172 },
            { title: "Corrigés Ch. 6 : Nombres Complexes", page: 202 },
            { title: "Corrigés Ch. 7 : Exponentielles & Puissances", page: 225 },
            { title: "Corrigés Ch. 8 : Complexes & Transformations du plan", page: 262 },
            { title: "Corrigés Ch. 9 : Suites Numériques", page: 277 },
            { title: "Corrigés Ch. 10 : Statistiques à deux variables", page: 294 },
            { title: "Corrigés Ch. 11 : Équations Différentielles", page: 312 }
        ]
    }
};


const STORAGE_KEY = "elci_device_token";

const authScreen = document.getElementById("auth-screen");
const readerScreen = document.getElementById("reader-screen");
const form = document.getElementById("activation-form");
const errorMsg = document.getElementById("error-msg");
const btnActivate = document.getElementById("btn-activate");
const userBadge = document.getElementById("user-badge");
const watermark = document.getElementById("dynamic-watermark");
const tabExercices = document.getElementById("tab-exercices");
const tabCorriges = document.getElementById("tab-corriges");
const chapterSelect = document.getElementById("chapter-select");

let currentDoc = "exercices";
let currentPage = 1;
let userRights = { accessExercices: true, accessCorriges: true };

function getOrCreateDeviceId() {
    let deviceId = localStorage.getItem("elci_device_id");
    if (!deviceId) {
        deviceId = "DEV-" + crypto.randomUUID();
        localStorage.setItem("elci_device_id", deviceId);
    }
    return deviceId;
}

async function checkExistingSession() {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved) return;

    try {
        const codeRef = doc(db, "codes", saved.code);
        const snap = await getDoc(codeRef);

        if (snap.exists() && snap.data().deviceId === saved.deviceId && !snap.data().revoked) {
            const d = snap.data();
            openReader(d.clientName, d.clientPhone, d.accessExercices !== false, d.accessCorriges !== false);
        } else {
            localStorage.removeItem(STORAGE_KEY);
        }
    } catch (e) {
        openReader(saved.clientName, saved.clientPhone, saved.accessExercices, saved.accessCorriges);
    }
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const rawCode = document.getElementById("access-code").value.trim().toUpperCase();
    if (!rawCode) return;

    btnActivate.disabled = true;
    errorMsg.classList.add("hidden");

    try {
        const codeRef = doc(db, "codes", rawCode);
        const snap = await getDoc(codeRef);

        if (!snap.exists()) {
            showError("Code invalide. Vérifiez la saisie ou contactez École en ligne C.I.");
            return;
        }

        const data = snap.data();
        const currentDeviceId = getOrCreateDeviceId();

        if (data.revoked) {
            showError("Ce code a été suspendu.");
            return;
        }

        if (data.activated && data.deviceId !== currentDeviceId) {
            showError("Accès refusé : ce code est déjà verrouillé sur un autre téléphone.");
            return;
        }

        if (!data.activated) {
            await updateDoc(codeRef, {
                activated: true,
                deviceId: currentDeviceId,
                activatedAt: new Date().toISOString()
            });
        }

        const allowEx = data.accessExercices !== false;
        const allowCor = data.accessCorriges !== false;

        localStorage.setItem(STORAGE_KEY, JSON.stringify({
            code: rawCode,
            deviceId: currentDeviceId,
            clientName: data.clientName,
            clientPhone: data.clientPhone,
            accessExercices: allowEx,
            accessCorriges: allowCor
        }));

        openReader(data.clientName, data.clientPhone, allowEx, allowCor);

    } catch (err) {
        showError("Erreur de connexion. Vérifiez votre internet pour la première activation.");
    } finally {
        btnActivate.disabled = false;
    }
});

function showError(msg) {
    errorMsg.textContent = msg;
    errorMsg.classList.remove("hidden");
    btnActivate.disabled = false;
}

function openReader(clientName, clientPhone, allowEx, allowCor) {
    userRights = { accessExercices: allowEx, accessCorriges: allowCor };

    authScreen.classList.add("hidden");
    readerScreen.classList.remove("hidden");

    userBadge.textContent = clientName;
    userBadge.classList.remove("hidden");
    watermark.textContent = `${clientName} — ${clientPhone}`;

    if (!allowEx) tabExercices.classList.add("locked");
    if (!allowCor) tabCorriges.classList.add("locked");

    switchDocument(allowEx ? "exercices" : "corriges");
}

function switchDocument(docKey) {
    if (docKey === "exercices" && !userRights.accessExercices) {
        alert("Votre code donne uniquement accès aux Corrigés. Contactez École en ligne C.I. pour débloquer les Exercices.");
        return;
    }
    if (docKey === "corriges" && !userRights.accessCorriges) {
        alert("Votre code donne uniquement accès aux Exercices. Contactez École en ligne C.I. (+225 05 4673 4573) pour débloquer les Corrigés.");
        return;
    }

    currentDoc = docKey;
    tabExercices.classList.toggle("active", docKey === "exercices");
    tabCorriges.classList.toggle("active", docKey === "corriges");

    const cfg = DOCS_CONFIG[docKey];
    document.getElementById("total-pages").textContent = cfg.totalPages;
    document.getElementById("page-input").max = cfg.totalPages;

    chapterSelect.innerHTML = "";
    cfg.chapters.forEach(ch => {
        const opt = document.createElement("option");
        opt.value = ch.page;
        opt.textContent = `${ch.title} (p. ${ch.page})`;
        chapterSelect.appendChild(opt);
    });

    loadPage(1);
}

function loadPage(num) {
    const cfg = DOCS_CONFIG[currentDoc];
    if (num < 1) num = 1;
    if (num > cfg.totalPages) num = cfg.totalPages;
    currentPage = num;

    const padded = String(num).padStart(3, "0");
    document.getElementById("page-image").src = `${cfg.folder}/page_${padded}.jpg`;
    document.getElementById("page-input").value = num;
    window.scrollTo({ top: 0, behavior: "smooth" });
}

tabExercices.addEventListener("click", () => switchDocument("exercices"));
tabCorriges.addEventListener("click", () => switchDocument("corriges"));
document.getElementById("prev-page").addEventListener("click", () => loadPage(currentPage - 1));
document.getElementById("next-page").addEventListener("click", () => loadPage(currentPage + 1));
document.getElementById("page-input").addEventListener("change", (e) => loadPage(parseInt(e.target.value, 10)));
chapterSelect.addEventListener("change", (e) => loadPage(parseInt(e.target.value, 10)));

checkExistingSession();