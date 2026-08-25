# AGARTIA

Un cabinet de curiosités en ligne. Sept dossiers sans rapport les uns avec les
autres, présentés comme un tableau d'enquête : punaises, fil rouge, tampons
« NON VÉRIFIÉ » et terminal d'amorçage.

Les dossiers :

| # | Dossier | Contenu |
|---|---------|---------|
| 01 | Archives déclassifiées | CIA Reading Room, FBI Vault, National Archives, NSA, AARO |
| 02 | Protocole corps | Nutrition, force, sommeil — sources qui citent des études |
| 03 | Accélération | IA et recherche : arXiv, Epoch AI, LessWrong, e/acc |
| 04 | Racines | Judaïsme : Sefaria, Chabad, Akadem, Hebcal |
| 05 | Agartha | Terre creuse : les textes du mythe + la géologie réelle |
| 06 | Contact | UAP, SETI, exoplanètes, paradoxe de Fermi |
| 07 | Le bazar | Sites inutiles, cartes en direct, vieux internets |

## Parti pris

Le ton est celui d'un enquêteur qui a trop d'onglets ouverts, mais **les liens
mènent tous à de vraies sources** : archives d'État, bibliothèques, revues à
comité de lecture, institutions. Les deux dossiers spéculatifs (Agartha,
Contact) sont signalés comme tels sur la page elle-même, avec un niveau
d'étrangeté affiché et, en face du mythe, ce que dit la science.

## Technique

Site statique, zéro dépendance, zéro build. Il s'ouvre aussi bien en
`file://` que derrière un serveur.

```
index.html            page d'accueil (tableau d'enquête)
archives.html …       les 7 pages dossier, générées depuis les mêmes données
assets/data.js        tout le contenu : dossiers, liens, notes, transmissions
assets/app.js         rendu, fils rouges, amorçage, oracle, konami
assets/style.css      la totalité du style
```

### Lancer en local

```bash
python3 -m http.server 8000
# puis http://localhost:8000
```

### Ajouter un lien ou un dossier

Tout est dans `assets/data.js`. Ajouter une entrée dans `sections[].liens`
suffit — le compteur de la page d'accueil et les pages se mettent à jour seuls.
Pour un nouveau dossier : ajouter la clé dans `AGARTIA.dossiers`, l'ajouter au
tableau `ordre` dans `app.js`, et copier une page dossier existante en changeant
`data-dossier`.

### Détails cachés

- Le compteur en haut à droite égrène le temps écoulé depuis le signal Wow!
  (15 août 1977, 22 h 16 UTC).
- `↑ ↑ ↓ ↓ ← → ← → B A` bascule le mode Terre creuse.
- Le bandeau du bas se met en pause au survol.
- L'amorçage ne se joue qu'une fois par onglet, et jamais si le système
  demande un mouvement réduit.

## Accessibilité

Contrastes tenus sur fond sombre, focus visible au clavier, jauges annoncées
aux lecteurs d'écran, et `prefers-reduced-motion` coupe glitch, scanlines et
défilement.

## Avertissement

Annuaire personnel et blague sérieuse. Rien de ce qui touche au folklore n'est
présenté comme établi. Vérifiez toujours la source primaire — y compris celles
listées ici.
