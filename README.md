# Vaztoodix RE Studio — Pack v5.4.1 (Base sans répétition)

## Contenu du ZIP
- `assets/vaz-common.css` : thème commun, grilles, carrousels, panneau Détails, accessibilité `prefers-reduced-motion`.
- `assets/vaz-common.js` : helpers UI, overrides, carrousels, bouton compte, rendu Détails.
- `assets/vaz-data-helpers.js` : catalogue central `ALL_CARDS` factorisé via `makeCards()`, fusion `data/mods.json` (overrides + nouvelles cartes), routage clic (lien unique direct vs panneau Détails + défilement).
- `index.html` : hub principal branché sur `data/mods.json` et filtrage instantané.
- `pages/mods.html` : catalogue complet des cartes et entrées `data/mods.json`.
- `pages/lua-cheats.html` : Zone Rouge avec lecteur embarqué et cartes filtrables.
- `scripts/audit_cards_diff.py` : analyse les écarts de champs entre cartes dupliquées, les patchs `<style id="vaz-...">` empilés et génère `cards_audit_report.json`.

## Utilisation rapide
1. Copier `assets/`, `index.html`, `pages/` et `scripts/` dans ton dépôt.
2. Lancer l'audit sur ton ancien dossier :
   `python scripts/audit_cards_diff.py /chemin/vers/ancien/projet`
