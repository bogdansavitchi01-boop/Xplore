async function incarcaDetaliiDestinatie() {
  const container = document.getElementById("destination-detail");
  const id = new URLSearchParams(window.location.search).get("id");
  try {
        let destinatii = window.destinatiiLocale;
    try {
      const raspuns = await fetch("../data/destinatii.json");
      if (raspuns.ok) destinatii = await raspuns.json();
    } catch (eroare) {
      // La deschiderea prin file://, browserul poate bloca fetch; folosim datele locale incluse.
    }
    if (!Array.isArray(destinatii)) throw new Error("Nu există date pentru destinații.");
    const destinatie = destinatii.find((item) => item.id === id);
    if (!destinatie) {
      container.innerHTML = '<h1 class="section-title center">Destinația nu a fost găsită</h1><p class="center"><a class="btn" href="destinatii.html">Vezi toate destinațiile</a></p>';
      return;
    }
    const imagine = imaginiDestinatii[destinatie.id] || "hero-bg.jpg";
    document.title = `${destinatie.oras} - Xplore`;
    container.innerHTML = `<a class="back-link" href="destinatii.html"><i class="fa-solid fa-arrow-left"></i> Toate destinațiile</a>
      <article class="detail-card">
        <img class="detail-image" src="../images/${imagine}" alt="${destinatie.oras}, ${destinatie.tara}">
        <div class="detail-copy"><p class="sub-title">${destinatie.tara}</p><h1 class="section-title">${destinatie.nume}</h1>
          <h2><i class="fa-solid fa-location-dot"></i> ${destinatie.oras}, ${destinatie.tara}</h2>
          <div class="rating">${afiseazaStele(destinatie.rating)} <span>${destinatie.rating}/5</span></div>
          <p>${destinatie.descriere}</p><a href="plan.html" class="btn">Planifică o călătorie</a>
        </div>
      </article>`;
  } catch (eroare) {
    container.innerHTML = '<p class="empty-results">Nu s-au putut încărca detaliile destinației. Verifică fișierul cu date.</p>';
  }
}

incarcaDetaliiDestinatie();


