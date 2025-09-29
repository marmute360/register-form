import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, mergeMap, switchMap } from 'rxjs/operators';
import * as FormActions from '../actions/form.actions';
import { CepService } from '../../features/form/services/cep.service';

@Injectable()
export class FormEffects {

  loadCep$ = createEffect(
  (actions$ = inject(Actions), service = inject(CepService)) =>
    actions$.pipe(
      ofType(FormActions.loadCep),
      mergeMap((action) =>
        service.buscarPorCep(action.cep).pipe(
          map(cepData => FormActions.setResidentialData({ 
            residentialData: {
                  street: cepData.logradouro,
                  district: cepData.bairro,
                  city: cepData.localidade,
                  state: cepData.estado,
                  cep: action.cep
                },
                valid: false
           })),
        catchError(error => of(FormActions.loadCepFailure({ error })))
        )
      )
    ),
  { functional: true }
);


}
