import { Component, computed, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Evenement } from '../../modeles/evenement';
import { EtatPlaces } from '../../pipes/etat-places';
import {RouterLink} from '@angular/router';
import { BadgeCategorie } from '../badge-categorie/badge-categorie';
@Component({
  selector: 'carte-evenement',
  imports: [DatePipe, EtatPlaces, RouterLink, BadgeCategorie],
  templateUrl: './carte-evenement.html',
  styleUrl: './carte-evenement.css',
})
export class CarteEvenement {
  readonly evenement = input.required<Evenement>();
  readonly favori = output<Evenement>();

  readonly termine = computed(() => this.evenement().date < new Date());

  ajouterAuxFavoris(): void {
    this.favori.emit(this.evenement());
  }
}