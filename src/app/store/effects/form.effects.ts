import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { merge, of } from 'rxjs';
import { catchError, map, mergeMap, switchMap } from 'rxjs/operators';
import { CepService } from '../../services/cep.service';
import * as FormActions from '../actions/form.actions';
import { IProfessional } from '../../interfaces/professional.interface';
import { ProfessionService } from '../../services/profession.service';

@Injectable()
export class FormEffects {

  loadCep$ = createEffect(
  (actions$ = inject(Actions), service = inject(CepService)) =>
    actions$.pipe(
      ofType(FormActions.loadCep),
      mergeMap((action) =>
        service.buscarPorCep(action.cep).pipe(
          map(cepData => FormActions.setResidentialData({ 
            street: cepData.logradouro,
            district: cepData.bairro,
            city: cepData.localidade,
            state: cepData.estado,
            cep: action.cep
           })),
        catchError(error => of(FormActions.loadCepFailure({ error })))
        )
      )
    ),
  { functional: true }
);


}
