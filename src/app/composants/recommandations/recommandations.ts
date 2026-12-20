import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evenement } from '../../modeles/evenement';
import { Evenements } from '../../services/evenements';

@Component({
  selector: 'recommandations',
  imports: [RouterLink, DatePipe],
  templateUrl: './recommandations.html',
  styleUrl: './recommandations.css',
})
export class Recommandations {
  private readonly evenements = inject(Evenements);

  readonly evenement = input.required<Evenement>();

  readonly similaires = computed(() =>
    this.evenements
      .liste()
      .filter(
        (e) =>
          e.categorie === this.evenement().categorie &&
          e.id !== this.evenement().id,
      )
      .slice(0, 3),
  );
}