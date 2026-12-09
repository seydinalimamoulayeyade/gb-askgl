/* Logique du site : pas besoin de modifier ce fichier pour mettre à jour le contenu. */
const $ = s => document.querySelector(s);
const fmt = n => n.toLocaleString("fr-FR").replace(/ /g, " ");
const waLien = txt => CONFIG.whatsapp ? `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(txt)}` : null;

/* Menu mobile */
const menuBtn = $(".menu-btn"), menu = $("#menu");
menuBtn.addEventListener("click", () => {
  const o = menu.classList.toggle("ouvert"); menuBtn.setAttribute("aria-expanded", o);
});
menu.addEventListener("click", e => { if (e.target.tagName === "A") { menu.classList.remove("ouvert"); menuBtn.setAttribute("aria-expanded", false); } });

/* Compte à rebours */
$("#rebours-sous").textContent = CONFIG.editionAppel;
function rebours() {
  const zone = $("#rebours-zone");
  if (!CONFIG.prochainAppel) { zone.innerHTML = '<span class="attente">Date annoncée prochainement par le Groupement central</span>'; return; }
  const ms = new Date(CONFIG.prochainAppel) - new Date();
  if (ms <= 0) { zone.innerHTML = '<span class="attente">L\'Appel a commencé. Bonne célébration à tous !</span>'; return; }
  const j = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4);
  zone.innerHTML = `<div class="compteur"><div><b>${j}</b><span>jours</span></div><div><b>${h}</b><span>heures</span></div><div><b>${m}</b><span>minutes</span></div></div>`;
}
rebours(); setInterval(rebours, 30000);

/* Avancement + journal */
const av = CONFIG.avancement;
$("#av-exemple").hidden = !av.exemple;
$("#avancement").innerHTML = av.sites.map(s => `
  <div class="site-av"><div class="ligne"><span>${s.nom}</span><span>${s.pct} %</span></div>
  <div class="jauge" role="progressbar" aria-label="Avancement ${s.nom}" aria-valuenow="${s.pct}" aria-valuemin="0" aria-valuemax="100"><i data-pct="${s.pct}"></i></div>
  <span class="etat">${s.etat}</span></div>`).join("");
$("#av-maj").textContent = "Dernière mise à jour : " + av.miseAJour;
$("#journal").innerHTML = CONFIG.journal.map(a => `<li><time>${a.date}</time><strong>${a.titre}</strong><p>${a.texte}</p></li>`).join("");
const obs = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.querySelectorAll("i[data-pct]").forEach(i => i.style.width = i.dataset.pct + "%"); obs.unobserve(e.target); }
}), { threshold: .3 });
obs.observe($("#avancement"));

/* Carte */
const pts = $("#points"), lieux = $("#lieux"), fiche = $("#fiche-lieu");
CONFIG.lieux.forEach(l => {
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  g.setAttribute("class", "pt " + l.type); g.dataset.id = l.id;
  const bas = l.y > 250;
  g.innerHTML = `<circle cx="${l.x}" cy="${l.y}" r="11"/><text x="${l.lx ?? l.x}" y="${l.ly ?? (bas ? l.y + 38 : l.y - 22)}" text-anchor="middle">${l.nom}</text>`;
  g.addEventListener("click", () => choisir(l.id)); g.style.cursor = "pointer";
  pts.appendChild(g);
  const li = document.createElement("li");
  li.innerHTML = `<button type="button" aria-pressed="false" data-id="${l.id}">${l.nom}<small>${l.type === "site" ? "Site de l'Appel" : "Cellule"}</small></button>`;
  li.firstChild.addEventListener("click", () => choisir(l.id));
  lieux.appendChild(li);
});
function choisir(id) {
  const l = CONFIG.lieux.find(x => x.id === id);
  document.querySelectorAll("#points .pt").forEach(p => p.classList.toggle("actif", p.dataset.id === id));
  document.querySelectorAll("#lieux button").forEach(b => b.setAttribute("aria-pressed", b.dataset.id === id));
  fiche.innerHTML = `<h3 style="margin-bottom:.4rem">${l.nom}</h3><p style="margin:0">${l.texte}</p>`;
}
choisir("yoff");

/* Galerie */
function vignette(legende, i) {
  const c = ["#04623A", "#0E7C4A", "#0B6E44"][i % 3];
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'><rect width='800' height='600' fill='${c}'/>
  <g opacity='.18'>${Array.from({length: 20}, (_, k) => `<rect x='${k * 40}' width='20' height='600' fill='#fff'/>`).join("")}</g>
  <path d='M330 360 L330 300 Q 365 290 400 240 Q 435 290 470 300 L470 360 Z' fill='#fff' opacity='.95'/>
  <line x1='400' y1='240' x2='400' y2='360' stroke='${c}' stroke-width='6'/>
</svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
const cats = ["Toutes", ...new Set(CONFIG.photos.map(p => p.categorie))];
let filtre = "Toutes", visibles = [], courant = 0;
$("#filtres").innerHTML = cats.map(c => `<button type="button" aria-pressed="${c === "Toutes"}" data-c="${c}">${c}</button>`).join("");
$("#filtres").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  filtre = b.dataset.c;
  document.querySelectorAll("#filtres button").forEach(x => x.setAttribute("aria-pressed", x === b));
  rendreGalerie();
});
function rendreGalerie() {
  visibles = CONFIG.photos.map((p, i) => ({ ...p, img: p.src || vignette(p.legende, i) }))
    .filter(p => filtre === "Toutes" || p.categorie === filtre);
  $("#galerie-liste").innerHTML = visibles.map((p, i) => `
    <li class="${filtre === "Toutes" ? p.taille : ""}"><button type="button" data-i="${i}" aria-label="Agrandir : ${p.legende}">
      <img src="${p.img}" alt="${p.legende}" loading="lazy">${p.src ? "" : '<span class="provisoire">Photo à venir</span>'}<span class="leg">${p.legende}</span></button></li>`).join("");
}
rendreGalerie();
const lb = $("#lightbox");
function montrer(i) { courant = (i + visibles.length) % visibles.length; const p = visibles[courant];
  $("#lb-img").src = p.img; $("#lb-img").alt = p.legende; $("#lb-leg").textContent = `${p.legende} (${courant + 1}/${visibles.length})`; }
$("#galerie-liste").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; montrer(+b.dataset.i); lb.showModal(); });
$("#lb-prec").onclick = () => montrer(courant - 1);
$("#lb-suiv").onclick = () => montrer(courant + 1);
$("#lb-fermer").onclick = () => lb.close();
lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
lb.addEventListener("keydown", e => { if (e.key === "ArrowLeft") montrer(courant - 1); if (e.key === "ArrowRight") montrer(courant + 1); });

/* Avant / après */
$("#curseur-comparer").addEventListener("input", e => $("#comparer").style.setProperty("--pos", e.target.value + "%"));

/* Objectif Taaral */
const ob = CONFIG.objectif;
$("#obj-exemple").hidden = !ob.exemple;
if (ob.cible > 0) {
  const pct = Math.min(100, Math.round(ob.collecte / ob.cible * 100));
  $("#obj-pct").textContent = pct + " %"; $("#obj-barre").style.width = pct + "%";
  $("#obj-detail").textContent = `${fmt(ob.collecte)} ${ob.unite} réunis sur ${fmt(ob.cible)} ${ob.unite}`;
} else { $("#obj-pct").textContent = ""; $("#obj-detail").textContent = "Montant de l'objectif à annoncer par le bureau."; }

/* Parrainage */
const pa = CONFIG.parrainage, qte = {};
$("#prix-exemple").hidden = !pa.exemple;
$("#parrain-table").innerHTML = pa.elements.map(el => { qte[el.id] = 0; return `
  <tr><td>${el.nom}</td><td class="prix">${fmt(el.prix)} FCFA</td>
  <td><div class="pas"><button type="button" data-id="${el.id}" data-d="-1" aria-label="Retirer : ${el.nom}">−</button>
  <output id="q-${el.id}">0</output>
  <button type="button" data-id="${el.id}" data-d="1" aria-label="Ajouter : ${el.nom}">+</button></div></td></tr>`; }).join("");
function majParrain() {
  let total = 0; const lignes = [];
  pa.elements.forEach(el => { total += qte[el.id] * el.prix; $("#q-" + el.id).textContent = qte[el.id];
    if (qte[el.id]) lignes.push(`- ${qte[el.id]} × ${el.nom}`); });
  $("#parrain-total").textContent = fmt(total) + " FCFA";
  const btn = $("#parrain-envoyer");
  const lien = waLien(`Bonjour, je souhaite soutenir Taaral Diamalahi :\n${lignes.join("\n")}\nTotal indicatif : ${fmt(total)} FCFA`);
  if (!lignes.length) { btn.setAttribute("aria-disabled", "true"); btn.style.opacity = .5; btn.removeAttribute("href"); $("#parrain-info").textContent = "Ajoutez au moins un élément."; }
  else if (!lien) { btn.setAttribute("aria-disabled", "true"); btn.style.opacity = .5; btn.removeAttribute("href"); $("#parrain-info").textContent = "Le numéro WhatsApp du bureau n'est pas encore configuré."; }
  else { btn.removeAttribute("aria-disabled"); btn.style.opacity = 1; btn.href = lien; $("#parrain-info").textContent = ""; }
}
$("#parrain-table").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return;
  qte[b.dataset.id] = Math.max(0, qte[b.dataset.id] + +b.dataset.d); majParrain(); });
majParrain();

/* Bénévole */
$("#b-cellule").innerHTML = [...CONFIG.cellules, "Autre / je ne sais pas"].map(c => `<option>${c}</option>`).join("");
$("#form-benevole").addEventListener("submit", e => {
  e.preventDefault();
  const r = $("#b-retour"), nom = $("#b-nom").value.trim();
  if (!nom) { r.className = "aide msg err"; r.textContent = "Indiquez votre prénom et votre nom."; $("#b-nom").focus(); return; }
  const comp = [...document.querySelectorAll(".puces input:checked")].map(c => c.value);
  const txt = `Bonjour, je souhaite rejoindre le Groupe Bâche.\nNom : ${nom}\nTéléphone : ${$("#b-tel").value || "-"}\nCellule : ${$("#b-cellule").value}\nDisponibilité : ${$("#b-dispo").value}\nCompétences : ${comp.join(", ") || "-"}\n${$("#b-msg").value}`;
  const lien = waLien(txt);
  if (!lien) { r.className = "aide msg err"; r.textContent = "Le numéro WhatsApp du bureau n'est pas encore configuré."; return; }
  window.open(lien, "_blank", "noopener"); r.className = "aide msg"; r.textContent = "WhatsApp s'ouvre avec votre message : il ne reste qu'à l'envoyer.";
});

/* Cellules + contact */
$("#cellules-liste").innerHTML = CONFIG.cellules.map(c => `<li>${c}</li>`).join("") + '<li class="vide"><span class="todo">Autres cellules à compléter</span></li>';
const ct = CONFIG.contact, vide = '<span class="todo">à compléter</span>';
$("#contact-dl").innerHTML = `
  <dt>Téléphone</dt><dd>${ct.telephone ? `<a href="tel:${ct.telephone.replace(/\s/g, "")}">${ct.telephone}</a>` : vide}</dd>
  <dt>WhatsApp</dt><dd>${CONFIG.whatsapp ? `<a href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener">Écrire au bureau</a>` : vide}</dd>
  <dt>E-mail</dt><dd>${ct.email ? `<a href="mailto:${ct.email}">${ct.email}</a>` : vide}</dd>
  <dt>Siège</dt><dd>${ct.adresse || vide + ", Yoff, Dakar"}</dd>
  <dt>Facebook</dt><dd><a href="${ct.facebook}" target="_blank" rel="noopener">Groupe Bâche Askgl Senegal</a></dd>`;

/* Divers */
$("#an").textContent = new Date().getFullYear();
addEventListener("scroll", () => $("#haut").classList.toggle("visible", scrollY > 900), { passive: true });
