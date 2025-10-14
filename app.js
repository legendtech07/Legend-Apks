import { auth, db } from "./firebase.js";
import {
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";

const appList = document.getElementById("appList");
const search = document.getElementById("search");

async function loadApps() {
  document.getElementById("loader").style.display = "block";
  const querySnap = await getDocs(collection(db, "apps"));
  appList.innerHTML = "";
  querySnap.forEach(doc => {
    const app = doc.data();
    const card = document.createElement("div");
    card.className = "app-card";
    card.innerHTML = `
      <img src="${app.image}" alt="${app.name}">
      <h3>${app.name}</h3>
      <p>${app.category}</p>
      <button class="download" onclick="downloadApp('${app.link}')">Download</button>
    `;
    appList.appendChild(card);
  });
  document.getElementById("loader").style.display = "none";
}

window.downloadApp = function (link) {
  const user = auth.currentUser;
  if (!user) {
    window.location.href = "login.html";
  } else {
    window.open(link, "_blank");
  }
};

loadApps();