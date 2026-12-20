import { DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';

@Component({
  selector: 'mes-reservations',
  imports: [DatePipe, RouterLink],
  templateUrl: './mes-reservations.html',
  styleUrl: './mes-reservations.css',
})
export class MesReservations {
  private readonly evenements = inject(Evenements);
  private readonly service = inject(Reservations);

  readonly lignes = computed(() =>
    this.service.mesReservations().map((reservation) => ({
      reservation,
      evenement: this.evenements.liste().find((e) => e.id === reservation.evenementId),
    })),
  );

  annuler(id: number): void {
    this.service.annuler(id);
  }
}