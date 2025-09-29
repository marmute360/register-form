import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { 
  selectIsPersonalValid, 
  selectIsResidentialValid, 
  selectIsProfessionalValid 
} from '../../store/selectors/form.selector';
import { map } from 'rxjs/operators';
import { combineLatest } from 'rxjs';

export const SummaryGuard: CanActivateFn = () => {
  const store = inject(Store);
  const router = inject(Router);

  return combineLatest([
    store.select(selectIsPersonalValid),
    store.select(selectIsResidentialValid),
    store.select(selectIsProfessionalValid)
  ]).pipe(
    map(([isPersonalValid, isResidentialValid, isProfessionalValid]) => {
      const allValid = isPersonalValid && isResidentialValid && isProfessionalValid;

      if (!allValid) {
        router.navigate(['/']); // volta para o stepper
        return false;
      }

      return true;
    })
  );
};
