import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function placesDisponibles(restantes: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valeur = Number(control.value);
    return valeur > restantes ? { placesDisponibles: { restantes } } : null;
  };
}