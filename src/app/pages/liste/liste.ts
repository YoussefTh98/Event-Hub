import { Component, computed, inject, signal } from '@angular/core';
import { Evenements } from '../../services/evenements';
import { Evenement } from '../../modeles/evenement';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { FormsModule } from '@angular/forms';
import { Categorie } from '../../modeles/evenement';
import { FiltreEvenements } from '../../pipes/filtre-evenements';
import { TriEvenements, CritereTri } from '../../pipes/tri-evenements';
@Component({
  selector: 'liste',
  imports: [CarteEvenement, FormsModule, FiltreEvenements, TriEvenements],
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
  readonly recherche = signal('');
  readonly categorie = signal<Categorie | 'toutes'>('toutes');
  readonly tri = signal<CritereTri>('date-asc');

 changerCategorie(event: Event): void {
   const valeur = (event.target as HTMLSelectElement).value;
   this.categorie.set(valeur as Categorie | 'toutes');
}

 changerTri(event: Event): void {
   const valeur = (event.target as HTMLSelectElement).value;
   this.tri.set(valeur as CritereTri);
}
}