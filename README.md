<h1 align="center">🎓 EventHub</h1>

<p align="center">
  Plateforme de gestion et de réservation des événements des clubs étudiants
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-22-DD0031?logo=angular&logoColor=white" alt="Angular 22">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/Git-F05032?logo=git&logoColor=white" alt="Git">
</p>

Application monopage développée avec Angular 22 : composants standalone, signals, formulaires réactifs et routes lazy-loadées.
Mini-projet « Développement côté client – Angular 22 », ISET Rades, année universitaire 2026-2027.

## 🚀 Lancement

```bash
npm install
ng serve        # http://localhost:4200
ng build        # compilation de production
```

## 🔑 Comptes de démonstration

L'authentification est simulée côté client : aucun serveur, la session est gardée par le service `Session`. Ce n'est pas une sécurité réelle.

| Rôle         | E-mail             | Mot de passe  |
|--------------|--------------------|---------------|
| Étudiant     | `etudiant@iset.tn` | `etudiant123` |
| Organisateur | `club@iset.tn`     | `club123`     |

## ✅ Exigences fonctionnelles

| Code  | Intitulé                                                                      | État        |
|-------|-------------------------------------------------------------------------------|-------------|
| EF-01 | Structure générale (en-tête, router-outlet, pied de page en `defer`)          | ✅ Réalisé  |
| EF-02 | Liste des événements (cartes, badge de catégorie, favoris, événement terminé) | ✅ Réalisé  |
| EF-03 | Recherche, filtres et tri (3 pipes personnalisés purs)                        | ✅ Réalisé  |
| EF-04 | Détail d'un événement (`withComponentInputBinding`, barre de remplissage)     | ✅ Réalisé  |
| EF-05 | Connexion et protection des routes (2 guards, paramètre `retour`)             | ✅ Réalisé  |
| EF-06 | Réservation de places (validateurs `nomComplet` et `placesDisponibles`)       | ✅ Réalisé  |
| EF-07 | Mes réservations (annulation, compteur d'en-tête réactif)                     | ✅ Réalisé  |
| EF-08 | Création d'un événement (validateur `dateFuture`)                             | ✅ Réalisé  |
| EF-09 | Page introuvable (route joker `**` en dernier)                                | ✅ Réalisé  |
| EF-10 | Bonus : `localStorage` et recommandations avec `defer`                        | ⭐ 2 bonus  |

## ⭐ Bonus EF-10

1. **Persistance dans le `localStorage`**, encapsulée dans les services : la session, les réservations et les événements survivent au rechargement. Fichiers : `services/stockage.ts`, `session.ts`, `reservations.ts`, `evenements.ts`.
2. **Événements recommandés** sur la page de détail, chargés avec `@defer (on viewport)` et ses blocs `@placeholder` et `@loading`. Fichiers : `composants/recommandations/` et `pages/detail/detail.html`.

## 🛠️ Choix techniques

- Composants standalone uniquement, sans `NgModule`. Contrôle de flux `@if`, `@for`, `@switch`, `@defer`.
- Injection avec `inject()`, sans service instancié avec `new`.
- État partagé dans des signals exposés en lecture seule (`asReadonly`), avec des mises à jour immuables.
- Aucun composant n'importe directement le tableau de données : tout passe par `Evenements`, `Reservations` et `Session`.
- Formulaires réactifs uniquement. `ngModel` n'est utilisé que pour la barre de recherche.
- Routes dans `app.routes.ts`, lazy-loading avec `loadComponent` sauf pour la liste.
- Aucun appel HTTP, aucune librairie UI : CSS écrit à la main.

## 📁 Structure

```text
src/app/
├── app.ts / app.html / app.routes.ts / app.config.ts
├── modeles/
│   ├── evenement.ts
│   ├── reservation.ts
│   └── utilisateur.ts
├── donnees/
│   └── evenements.ts            jeu de données initial
├── services/
│   ├── evenements.ts
│   ├── reservations.ts
│   ├── session.ts
│   └── stockage.ts              lecture/écriture localStorage
├── guards/
│   ├── auth-guard.ts
│   └── organisateur-guard.ts
├── validateurs/
│   ├── nom-complet.ts
│   ├── places-disponibles.ts
│   └── date-future.ts
├── pipes/
│   ├── filtre-evenements.ts
│   ├── tri-evenements.ts
│   └── etat-places.ts
├── composants/
│   ├── en-tete/
│   ├── pied-page/
│   ├── carte-evenement/
│   ├── badge-categorie/
│   └── recommandations/
└── pages/
    ├── liste/
    ├── detail/
    ├── reservation/
    ├── mes-reservations/
    ├── nouvel-evenement/
    ├── connexion/
    └── introuvable/
```

## 🧩 Difficultés rencontrées

- Le texte du bouton « Réserver » était invisible à cause d'une règle `.detail > a` trop large. Corrigé avec `.detail > a:not(.bouton)`.
- L'identifiant de l'URL n'arrivait pas dans le composant de détail avant l'ajout de `withComponentInputBinding()`.
- La session et les réservations étaient perdues au rechargement. Résolu avec le `localStorage`, en reconvertissant les dates JSON en objets `Date`.
- `nomComplet` et `dateFuture` s'utilisent directement, alors que `placesDisponibles(restantes)` est une fabrique qu'on appelle avec ses arguments.

## ⚠️ Limites connues

- Les guards ne protègent que la navigation côté client, puisque l'authentification est simulée.
- Si le jeu de données initial change, il faut supprimer les clés `eventhub.*` du `localStorage`.

## 📸 Captures d'écran

### Liste des événements
![Liste](docs/liste.png)
![Liste, suite](docs/liste1.png)

### Détail d'un événement
![Détail](docs/detail.png)

### Réservation
![Réservation](docs/reservation.png)

### Création d'un événement
![Création](docs/creation.png)
![Création, suite](docs/suite-creation.png)
![Création, fin](docs/suite-creation1.png)
