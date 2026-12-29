# Hébergement sur GitHub Pages pour l'URL permanente du QR Code de Scène

Une fois imprimé sur l'Affichette de Scène, l'URL encodée dans le QR Code de Scène ne peut plus être modifiée sans réimprimer le support. Nous hébergeons la Page Vitrine gratuitement sur GitHub Pages via le dépôt public `WilliamAtzel/sunset-ride` (`https://williamatzel.github.io/sunset-ride/`), ce qui évite toute dépendance à un compte tiers tout en offrant HTTPS automatique et un CDN mondial.

## Considered Options

- **Vercel** : performances excellentes, mais impose un compte tiers supplémentaire à connecter et maintenir.
- **Service type Linktree** : mise en place rapide, mais dépendance commerciale, branding tiers ou abonnement payant pour personnaliser et rester rapide.
- **Nom de domaine personnalisé** : reste compatible ultérieurement via CNAME GitHub Pages si le groupe souhaite découpler totalement l'URL de GitHub avant une future impression.

## Consequences

- Le nom du dépôt (`sunset-ride`) et le compte GitHub (`WilliamAtzel`) deviennent partie intégrante de l'URL imprimée : ils ne doivent pas être renommés après impression de l'Affichette de Scène.
