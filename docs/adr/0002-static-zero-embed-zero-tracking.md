# Page statique pure sans lecteur embarqué ni tracking

La Page Vitrine est scannée pendant des concerts en salle ou en resort (ex. Club Med), où la 4G et le Wi-Fi sont souvent saturés et où le Spectateur accorde quelques secondes d'attention. Nous choisissons un site statique pur (HTML/CSS/JS minimal), sans lecteur vidéo YouTube intégré et sans outil d'analytics, afin de garantir un affichage quasi instantané et zéro bannière cookies RGPD.

## Considered Options

- **Lecteur YouTube embarqué** : permettrait d'écouter un extrait sur place, mais ajoute plusieurs centaines de kilo-octets et de requêtes tierces qui dégradent le chargement sur réseau faible.
- **Analytics (Google Analytics, Plausible, etc.)** : permettrait de compter les scans, mais impose soit une bannière cookies qui casse la conversion immédiate, soit un service payant/tiers à maintenir.
- **Framework JS (Next.js, React, Vite)** : surdimensionné pour une page unique et augmente inutilement le poids transféré.
