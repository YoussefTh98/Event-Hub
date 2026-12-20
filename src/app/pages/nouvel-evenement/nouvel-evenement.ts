import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Categorie } from '../../modeles/evenement';
import { Evenements } from '../../services/evenements';
import { dateFuture } from '../../validateurs/date-future';

@Component({
  selector: 'nouvel-evenement',
  imports: [ReactiveFormsModule],
  templateUrl: './nouvel-evenement.html',
  styleUrl: './nouvel-evenement.css',
})
export class NouvelEvenement {
  private readonly evenements = inject(Evenements);
  private readonly router = inject(Router);

  readonly categories: Categorie[] = ['atelier', 'conference', 'competition', 'sortie'];

  readonly formulaire = new FormGroup({
    titre: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(5), Validators.maxLength(60)],
    }),
    description: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(20)],
    }),
    categorie: new FormControl<Categorie>('atelier', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    club: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    lieu: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    date: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, dateFuture],
    }),
    capacite: new FormControl(10, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(5), Validators.pattern(/^\d+$/)],
    }),
    gratuit: new FormControl(false, { nonNullable: true }),
  });

  publier(): void {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }

    const valeurs = this.formulaire.getRawValue();
    const evenement = this.evenements.ajouter({
      ...valeurs,
      date: new Date(valeurs.date),
    });

    this.router.navigate(['/evenements', evenement.id]);
  }
}