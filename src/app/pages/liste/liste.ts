import { Component, computed, inject, signal } from '@angular/core';
import { Evenements } from '../../services/evenements';
import { Evenement } from '../../modeles/evenement';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';

@Component({
  selector: 'liste',
  imports: [CarteEvenement],
  templateUrl: './liste.html',
  styleUrl: './liste.css',
})
export class Liste {
  private readonly service = inject(Evenements);

  readonly evenements = this.service.liste;
  readonly favoris = signal<number[]>([]);
  readonly nombreFavoris = computed(() => this.favoris().length);

  ajouterFavori(evenement: Evenement): void {
    if (!this.favoris().includes(evenement.id)) {
      this.favoris.update(ids => [...ids, evenement.id]);// Add the event ID to the list of favorites 
    }
  }
}