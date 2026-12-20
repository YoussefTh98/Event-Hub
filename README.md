# EventHub

Plateforme de gestion et de réservation des événements des clubs étudiants.
Application monopage développée avec Angular 22 (composants standalone, signals, formulaires réactifs, routes lazy-loadées).

Mini-projet « Développement côté client – Angular 22 », ISET Rades, année universitaire 2026-2027.

## Lancement

```bash
npm install
ng serve        # http://localhost:4200
ng build        # compilation de production
```

## Comptes de démonstration

L'authentification est simulée côté client : aucun serveur, la session est gardée par le service `Session`. Ce n'est pas une sécurité réelle.

| Rôle | E-mail | Mot de passe |
|---|---|---|
| Étudiant | etudiant@iset.tn | etudiant123 |
| Organisateur | club@iset.tn | club123 |

## Exigences fonctionnelles

| Code | Intitulé | État |
|---|---|---|
| EF-01 | Structure générale (en-tête, router-outlet, pied de page en `defer`) | Réalisé |
| EF-02 | Liste des événements (cartes, badge de catégorie, favoris, événement terminé) | Réalisé |
| EF-03 | Recherche, filtres et tri (pipes `filtreEvenements`, `triEvenements`, `etatPlaces`) | Réalisé |
| EF-04 | Détail d'un événement (`withComponentInputBinding`, barre de remplissage) | Réalisé |
| EF-05 | Connexion et protection des routes (`authGuard`, `organisateurGuard`, paramètre `retour`) | Réalisé |
| EF-06 | Réservation de places (validateurs `nomComplet` et `placesDisponibles`) | Réalisé |
| EF-07 | Mes réservations (annulation, compteur d'en-tête réactif) | Réalisé |
| EF-08 | Création d'un événement (validateur `dateFuture`, navigation vers le détail) | Réalisé |
| EF-09 | Page introuvable (route joker `**` en dernier) | Réalisé |
| EF-10 | Bonus | Voir ci-dessous |

## Bonus EF-10

1. **Persistance dans le `localStorage`**, encapsulée dans les services : la session, les réservations et les événements (créés ou modifiés) survivent au rechargement. Fichiers : `services/stockage.ts`, `session.ts`, `reservations.ts`, `evenements.ts`.
2. **Événements recommandés** sur la page de détail, chargés avec `@defer (on viewport)` et ses blocs `@placeholder` et `@loading`. Fichiers : `composants/recommandations/` et `pages/detail/detail.html`.

## Choix techniques

- Composants standalone uniquement, sans `NgModule`. Contrôle de flux `@if`, `@for`, `@switch`, `@defer`.
- Injection avec `inject()`, sans service instancié avec `new`.
- État partagé dans des signals exposés en lecture seule (`asReadonly`), avec des mises à jour immuables (spread, `filter`, `map`).
- Aucun composant n'importe directement le tableau de données : tout passe par `Evenements`, `Reservations` et `Session`.
- Formulaires réactifs uniquement. `ngModel` n'est utilisé que pour la barre de recherche.
- Routes déclarées dans `app.routes.ts`, lazy-loading avec `loadComponent` pour toutes les pages sauf la liste.
- Aucun appel HTTP, aucune librairie UI : le CSS est écrit à la main.

## Difficultés rencontrées

- Le texte du bouton « Réserver » était invisible à cause d'une règle `.detail > a` trop large. Corrigé avec `.detail > a:not(.bouton)`.
- L'identifiant de l'URL n'arrivait pas dans le composant de détail avant l'ajout de `withComponentInputBinding()` dans `app.config.ts`.
- La session et les réservations étaient perdues à chaque rechargement. Résolu par la persistance `localStorage`, avec reconversion des dates JSON en objets `Date`.
- Les validateurs `nomComplet` et `dateFuture` s'utilisent directement, alors que `placesDisponibles(restantes)` est une fabrique qu'on appelle avec ses arguments.

## Limites connues

- Les guards ne protègent que la navigation côté client, car l'authentification est simulée. Une vraie application vérifierait les droits sur un serveur.
- Le `localStorage` est lié au navigateur. Si le jeu de données initial change, il faut supprimer les clés `eventhub.*` dans les outils de développement.

## Captures d'écran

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

## Structure
