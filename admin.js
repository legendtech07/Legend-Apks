import { auth, db } from "./firebase.js";
import {
  collection,
  addDoc,
  getDocs
} from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.3.0/firebase-auth.js";

const adminEmail = "legendtechlord@gmail.com";

onAuthStateChanged(auth, async (user) => {
  if (!user || user.email !== adminEmail) {
    alert("Access denied.");
    window.location.href = "login.html";
    return;
  }
  loadApps();
  loadUsers();
});

document.getElementById("addBtn").addEventListener("click", async () => {
  const name = appName.value.trim();
  const category = appCategory.value.trim();
  const image = appImage.value.trim();
  const link = appLink.value.trim();

  if (!name || !category || !image || !link) return alert("All fields required!");

  await addDoc(collection(db, "apps"), { name, category, image, link });
  alert("App added!");
  loadApps();
});

async function loadApps() {
  const list = document.getElementById("appList");
  const snap = await getDocs(collection(db, "apps"));
  list.innerHTML = "";
  snap.forEach(doc => {
    const a = doc.data();
    list.innerHTML += `<li>${a.name} (${a.category})</li>`;
  });
}

async function loadUsers() {
  const list = document.getElementById("userList");
  const snap = await getDocs(collection(db, "users"));
  list.innerHTML = "";
  snap.forEach(doc => {
    const u = doc.data();
    list.innerHTML += `<li>${u.email}</li>`;
  });
}