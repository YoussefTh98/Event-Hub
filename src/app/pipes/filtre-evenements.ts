import { Pipe, PipeTransform } from '@angular/core';
import { Categorie, Evenement } from '../modeles/evenement';

@Pipe({ name: 'filtreEvenements' })
export class FiltreEvenements implements PipeTransform {
  transform(
    evenements: readonly Evenement[],
    recherche: string,
    categorie: Categorie | 'toutes',
  ): Evenement[] {
    const terme = recherche.trim().toLowerCase();

    return evenements.filter(
      e =>
        (categorie === 'toutes' || e.categorie === categorie) &&
        `${e.titre} ${e.club}`.toLowerCase().includes(terme),
    );
  }
}