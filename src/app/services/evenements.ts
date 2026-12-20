import { Injectable, signal } from '@angular/core';
import { Evenement } from '../modeles/evenement';
import { EVENEMENTS_INITIAUX } from '../donnees/evenements';

@Injectable({ providedIn: 'root' })
export class Evenements {
  private readonly _liste = signal<Evenement[]>([...EVENEMENTS_INITIAUX]);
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