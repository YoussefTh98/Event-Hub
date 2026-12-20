import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { EtatPlaces } from '../../pipes/etat-places';
import { BadgeCategorie } from '../../composants/badge-categorie/badge-categorie';
import {Recommandations} from '../../composants/recommandations/recommandations';
@Component({
  selector: 'detail',
  imports: [DatePipe, RouterLink, EtatPlaces, BadgeCategorie, Recommandations],
  templateUrl: './detail.html',
  styleUrl: './detail.css',
})
export class Detail {
  private readonly service = inject(Evenements);
  private readonly reservations = inject(Reservations);

  readonly id = input.required<string>();

  readonly evenement = computed(() =>
    this.service.liste().find((e) => e.id === Number(this.id())),
  );

  readonly restantes = computed(() => {
    const e = this.evenement();
    return e ? e.capacite - e.placesReservees : 0;
  });

  readonly taux = computed(() => {
    const e = this.evenement();
    return e && e.capacite > 0 ? Math.round((e.placesReservees / e.capacite) * 100) : 0;
  });

  readonly termine = computed(() => {
    const e = this.evenement();
    return !!e && e.date.getTime() < Date.now();
  });

  readonly complet = computed(() => this.restantes() <= 0);

  readonly dejaInscrit = computed(() => {
    const e = this.evenement();
    return !!e && this.reservations.mesReservations().some((r) => r.evenementId === e.id);
  });
}