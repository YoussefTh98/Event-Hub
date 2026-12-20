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
}}