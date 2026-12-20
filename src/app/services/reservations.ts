import { computed, inject, Injectable, signal, effect } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { Evenements } from './evenements';
import { Session } from './session';
import { ecrire, lire } from './stockage';
@Injectable({
  providedIn: 'root',
})
export class Reservations {
  private readonly session = inject(Session);
  private readonly evenements = inject(Evenements);
  private readonly reservationsEtat = signal<Reservation[]>(
  lire<Reservation[]>('eventhub.reservations', []).map((r) => ({
    ...r,
    dateReservation: new Date(r.dateReservation),
  })),
);
    private prochainId =
    Math.max(0, ...this.reservationsEtat().map((r) => r.id)) + 1;

  constructor() {
    effect(() => ecrire('eventhub.reservations', this.reservationsEtat()));
  }
  readonly reservations = this.reservationsEtat.asReadonly();
  readonly mesReservations = computed(() => {
    const email = this.session.utilisateur()?.email;
    return this.reservations().filter(
      (reservation) => reservation.email === email,
    );
  });
  readonly nombreReservations = computed(
    () => this.mesReservations().length,
  );
  ajouter(evenementId: number, email: string, nbPlaces: number, telephone: string): void {
    const reservation: Reservation = {
      id: this.prochainId++,
      evenementId,
      email,
      nbPlaces,
      telephone,
      dateReservation: new Date(),
    };
    this.reservationsEtat.update((liste) => [...liste, reservation]);
    this.evenements.ajusterPlaces(evenementId, nbPlaces);
  }
  annuler(id: number): void {
    const reservation = this.reservationsEtat().find((r) => r.id === id);
    if (!reservation) return;

    this.reservationsEtat.update((liste) => liste.filter((r) => r.id !== id));
    this.evenements.ajusterPlaces(reservation.evenementId, -reservation.nbPlaces);
  }
}