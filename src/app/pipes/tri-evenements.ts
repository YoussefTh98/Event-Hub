import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

export type CritereTri = 'date-asc' | 'date-desc' | 'places';

@Pipe({ name: 'triEvenements' })
export class TriEvenements implements PipeTransform {
  transform(evenements: readonly Evenement[], critere: CritereTri): Evenement[] {
    const copie = [...evenements];

    switch (critere) {
      case 'date-asc':
        return copie.sort((a, b) => a.date.getTime() - b.date.getTime());
      case 'date-desc':
        return copie.sort((a, b) => b.date.getTime() - a.date.getTime());
      case 'places':
        return copie.sort(
          (a, b) =>
            b.capacite - b.placesReservees - (a.capacite - a.placesReservees),
        );
    }
  }
}