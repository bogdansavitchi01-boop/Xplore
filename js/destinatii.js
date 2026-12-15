const imaginiDestinatii = {
  viena: "vienna.webp",
  praga: "prague.jpg",
  kemer: "kemer.jpg",
  santorini: "greece.webp",
  roma: "rome.webp",
  bukovel: "bukovel.jpeg"
};

function textNormalizat(text) {
  return text.normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ș|ş/gi, "s")
    .replace(/ț|ţ/gi, "t")
    .toLocaleLowerCase("ro");
}

function afiseazaStele(rating) {
  const stele = Math.max(0, Math.min(5, Math.round(Number(rating))));
  return `<span class="stars" aria-label="Rating ${stele} din 5">${"★".repeat(stele)}${"☆".repeat(5 - stele)}</span>`;
}

function cardDestinatie(destinatie) {
  const imagine = imaginiDestinatii[destinatie.id] || "hero-bg.jpg";
  return `<article class="destination destination-card">
    <a href="destinatie.html?id=${encodeURIComponent(destinatie.id)}">
      <img class="destination-img" src="../images/${imagine}" alt="${destinatie.oras}, ${destinatie.tara}">
      <h2>${destinatie.nume}</h2>
    </a>
    <h3 class="sub-title">${destinatie.oras}, ${destinatie.tara}</h3>
    <div class="rating">${afiseazaStele(destinatie.rating)} <span>${destinatie.rating}/5</span></div>
  </article>`;
}

async function incarcaDestinatii() {
  const lista = document.getElementById("destinations-list");
  if (!lista) return;
  const rezumat = document.getElementById("search-summary");
  const formularCautare = document.querySelector(".search-bar");
  const campCautare = formularCautare?.querySelector('input[name="q"]');
  try {
        let destinatii = window.destinatiiLocale;
    try {
      const raspuns = await fetch("../data/destinatii.json");
      if (raspuns.ok) destinatii = await raspuns.json();
    } catch (eroare) {
      // La deschiderea prin file://, browserul poate bloca fetch; folosim datele locale incluse.
    }
    if (!Array.isArray(destinatii)) throw new Error("Nu există date pentru destinații.");

    function filtreazaDestinatii(valoare) {
      const cautare = valoare.trim();
      const termen = textNormalizat(cautare);
      const cuvinteCautate = termen.match(/[\p{L}\p{N}]+/gu) || [];
      const rezultate = destinatii.filter((destinatie) => {
        const continut = textNormalizat(`${destinatie.nume} ${destinatie.tara} ${destinatie.oras} ${destinatie.descriere}`);
        const cuvinteDestinatie = continut.match(/[\p{L}\p{N}]+/gu) || [];
        return cuvinteCautate.every((cuvant) =>
          cuvinteDestinatie.some((cuvantDestinatie) => cuvantDestinatie.startsWith(cuvant))
        );
      });
      rezumat.textContent = cautare
        ? `${rezultate.length} rezultate pentru „${cautare}”`
        : `${destinatii.length} destinații disponibile`;
      lista.innerHTML = rezultate.length
        ? rezultate.map(cardDestinatie).join("")
        : '<p class="empty-results">Nu am găsit destinații pentru această căutare. Încearcă alt cuvânt.</p>';
    }

    const termenInitial = new URLSearchParams(window.location.search).get("q") || "";
    if (campCautare) campCautare.value = termenInitial;
    filtreazaDestinatii(termenInitial);

    campCautare?.addEventListener("input", () => {
      filtreazaDestinatii(campCautare.value);
      const url = new URL(window.location.href);
      const termen = campCautare.value.trim();
      if (termen) url.searchParams.set("q", termen);
      else url.searchParams.delete("q");
      window.history.replaceState({}, "", url);
    });
  } catch (eroare) {
    lista.innerHTML = '<p class="empty-results">Nu s-au putut încărca destinațiile. Verifică dacă fișierul de date este disponibil.</p>';
  }
}

incarcaDestinatii();



