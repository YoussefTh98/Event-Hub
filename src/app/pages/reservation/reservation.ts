import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';
import { nomComplet } from '../../validateurs/nom-complet';
import { placesDisponibles } from '../../validateurs/places-disponibles';

@Component({
  selector: 'reservation',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './reservation.html',
  styleUrl: './reservation.css',
})
export class ReservationPage implements OnInit {
  private readonly evenements = inject(Evenements);
  private readonly reservations = inject(Reservations);
  private readonly session = inject(Session);

  readonly id = input.required<string>();
  readonly confirme = signal(false);

  readonly evenement = computed(() =>
    this.evenements.liste().find(e => e.id === Number(this.id())),
  );

  formulaire!: FormGroup<{
    nom: FormControl<string>;
    telephone: FormControl<string>;
    nbPlaces: FormControl<number>;
    reglement: FormControl<boolean>;
  }>;

  ngOnInit(): void {
    const e = this.evenement();
    const restantes = e ? e.capacite - e.placesReservees : 0;

    this.formulaire = new FormGroup({
      nom: new FormControl(this.session.utilisateur()?.nom ?? '', {
        nonNullable: true,
        validators: [Validators.required, nomComplet],
      }),
      telephone: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.pattern(/^\d{8}$/)],
      }),
      nbPlaces: new FormControl(1, {
        nonNullable: true,
        validators: [Validators.required, Validators.min(1), Validators.max(4), placesDisponibles(restantes)],
      }),
      reglement: new FormControl(false, {
        nonNullable: true,
        validators: [Validators.requiredTrue],
      }),
    });
  }

  soumettre(): void {
    const e = this.evenement();
    const utilisateur = this.session.utilisateur();

    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }
    if (!e || !utilisateur) return;

    const { telephone, nbPlaces } = this.formulaire.getRawValue();
    this.reservations.ajouter(e.id, utilisateur.email, nbPlaces, telephone);
    this.confirme.set(true);
  }
}