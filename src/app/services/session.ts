import { Injectable, computed, effect, signal } from '@angular/core';
import { Utilisateur } from '../modeles/utilisateur';
import { ecrire, lire } from './stockage';
interface Compte extends Utilisateur {
  motDePasse: string;
}

@Injectable({ providedIn: 'root' })
export class Session {
  private readonly comptes: Compte[] = [
    { email: 'etudiant@iset.tn', motDePasse: 'etudiant123', nom: 'Étudiant ISET', role: 'etudiant' },
    { email: 'club@iset.tn', motDePasse: 'club123', nom: 'Club ISET', role: 'organisateur' },
  ];
  private readonly _utilisateur = signal<Utilisateur | null>(
  lire<Utilisateur | null>('eventhub.session', null),
);
constructor() {
  effect(() => ecrire('eventhub.session', this._utilisateur()));
}
  readonly utilisateur = this._utilisateur.asReadonly();
  readonly connecte = computed(() => this._utilisateur() !== null);
  readonly role = computed(() => this._utilisateur()?.role ?? null);

  connecter(email: string, motDePasse: string): boolean {
    const compte = this.comptes.find(
      c => c.email === email.trim().toLowerCase() && c.motDePasse === motDePasse,
    );
    if (!compte) return false;

    this._utilisateur.set({ email: compte.email, nom: compte.nom, role: compte.role });
    return true;
  }

  deconnecter(): void {
    this._utilisateur.set(null);
  }
}