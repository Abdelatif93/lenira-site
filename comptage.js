// Page de confidentialité : refuser le comptage des visites, ou changer d'avis.
(() => {
  const CLE = 'lenira-sans-comptage';
  const bouton = document.getElementById('refus-comptage');
  const etat = document.getElementById('etat-comptage');
  if (!bouton) return;
  const refuse = () => localStorage.getItem(CLE) === '1';
  const montrer = () => { bouton.textContent = refuse() ? 'Accepter à nouveau le comptage' : 'Ne plus compter mes visites'; };
  try { montrer(); } catch { etat.textContent = 'Ton navigateur bloque l\'enregistrement de ce choix. Active « Ne pas me suivre » dans ses réglages : ta visite ne sera pas comptée.'; return; }
  bouton.hidden = false;
  bouton.addEventListener('click', () => {
    if (refuse()) localStorage.removeItem(CLE); else localStorage.setItem(CLE, '1');
    montrer();
    etat.textContent = refuse() ? 'C\'est noté : tes visites ne sont plus comptées.' : 'C\'est noté : tes visites sont à nouveau comptées.';
  });
})();
