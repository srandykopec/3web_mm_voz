// Po načítaní súboru script.js sa vykoná nasledujúci riadok a niečo vypíše do konzoly prehliadača
console.log("Ahoj, JavaScript beží ✅");

// Nájde v dokumente element s id="btn" (tlačidlo „Klikni ma") a uloží si naň referenciu


// Nájde element s id="text" (odsek, ktorého obsah budeme meniť)


// Nájde element s id="btn-bg" (tlačidlo na zmenu farby pozadia stránky)


// Overí, či existujú oba prvky: tlačidlo aj odsek s textom
if (btn && text) {
  // Zaregistruje obsluhu udalosti: po kliknutí na tlačidlo sa spustí funkcia
  btn.addEventListener("click", () => {
    // Vo vnútri handlera zmení textový obsah odseku na zadanú správu
    text.textContent = "Klik funguje. JavaScript zmenil obsah.";
  });
}

// Overí, či existuje tlačidlo na zmenu pozadia
if (btnBg) {
  // Po kliknutí na tlačidlo sa vykoná funkcia
  btnBg.addEventListener("click", () => {
    // Na elemente <body> sa prepne CSS trieda "alternativne-pozadie" (ak tam je, odstráni sa; ak nie je, pridá sa)
    document.body.classList.toggle("");
  });
}
