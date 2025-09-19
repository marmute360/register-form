import { createFeatureSelector, createSelector } from '@ngrx/store';
import { FormState } from '../reducers/form.reducer';

export const selectFormState = createFeatureSelector<FormState>('form');


export const selectPersonalData = createSelector(
    selectFormState,
    (state: FormState) => state.personalData
)

export const selectResidentialData = createSelector(
  selectFormState,
  (state: FormState) => state.residentialData
);

export const selectProfessionData = createSelector(
  selectFormState,
  (state: FormState) => state.professionalData
);

export const selectFormError = createSelector(
  selectFormState,
  (state: FormState) => state.error
);


