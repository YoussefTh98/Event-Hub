import { Injectable, signal , effect } from '@angular/core';
import { Evenement } from '../modeles/evenement';
import { EVENEMENTS_INITIAUX } from '../donnees/evenements';
import { ecrire, lire } from './stockage';
@Injectable({ providedIn: 'root' })
export class Evenements {
  private readonly _liste = signal<Evenement[]>(
    lire<Evenement[]>('eventhub.evenements', EVENEMENTS_INITIAUX).map((e) => ({
      ...e,
      date: new Date(e.date),
    })),
  );
  constructor() {
    effect(() => ecrire('eventhub.evenements', this._liste()));
  }
  readonly liste = this._liste.asReadonly();
  ajusterPlaces(id: number, delta: number): void {
  this._liste.update(liste =>
    liste.map(e => (e.id === id ? { ...e, placesReservees: e.placesReservees + delta } : e)),
  );
  }
  ajouter(donnees: Omit<Evenement, 'id' | 'placesReservees'>): Evenement {
  const id = Math.max(0, ...this._liste().map((e) => e.id)) + 1;
  const evenement: Evenement = { ...donnees, id, placesReservees: 0 };
  this._liste.update((liste) => [...liste, evenement]);
  return evenement;
}

}