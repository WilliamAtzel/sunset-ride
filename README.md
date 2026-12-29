# Sunset Ride — Page Vitrine Mobile

Page vitrine mobile ultra-légère pour le groupe **Sunset Ride** (*Live Music · Pop / Folk*), conçue pour être scannée depuis un **QR Code de Scène** pendant les concerts.

- **URL de production** : `https://williamatzel.github.io/sunset-ride/`
- **Instagram** : https://www.instagram.com/sunset_ride_music/
- **YouTube** : https://www.youtube.com/@SunsetRideMusic
- **Booking & Contact** : DM Instagram (`https://ig.me/m/sunset_ride_music`)

## QR Code de Scène (prêt à imprimer)

Les fichiers haute définition (correction d'erreur niveau **H**, noir sur fond blanc) se trouvent dans `qr/` :

- `qr/sunset-ride-qr.svg` — vectoriel (recommandé pour impression d'affichette de scène à toute taille)
- `qr/sunset-ride-qr-2048.png` — PNG 2048×2048 px haute résolution

## Remplacer l'emblème par une photo ou un logo

1. Déposez votre image optimisée (ex. `assets/logo.webp`, ~300×300 px).
2. Dans `index.html`, remplacez le `<svg>` dans `.emblem` par :
   ```html
   <img src="assets/logo.webp" alt="Sunset Ride" class="avatar-img" width="96" height="96" decoding="async">
   ```

## Documentation d'architecture

- [GLOSSARY.md](./GLOSSARY.md) — Vocabulaire du domaine
- [docs/adr/](./docs/adr/) — Décisions d'architecture (ADR)
