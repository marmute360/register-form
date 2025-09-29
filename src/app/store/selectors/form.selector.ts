import { createFeatureSelector, createSelector } from '@ngrx/store';
import { FormState } from '../reducers/form.reducer';

  export const selectFormState = createFeatureSelector<FormState>('form');

  // acessa cada seção completa data + validators
  export const selectPersonalSection = createSelector(
    selectFormState,
    state => state.personalData
  );

  export const selectResidentialSection = createSelector(
    selectFormState,
    state => state.residentialData
  );

  export const selectProfessionalSection = createSelector(
    selectFormState,
    state => state.professionalData
  );

  // acessa só os dados crus
  export const selectPersonalData = createSelector(
    selectPersonalSection,
    section => section.data
  );

  export const selectResidentialData = createSelector(
    selectFormState,
    state => state.residentialData.data
  );

  export const selectProfessionalData = createSelector(
    selectProfessionalSection,
    section => section.data
  );

  // acessa só os validators
  export const selectIsPersonalValid = createSelector(
    selectPersonalSection,
    section => section.valid
  );

  export const selectIsResidentialValid = createSelector(
    selectResidentialSection,
    section => section.valid
  );

  export const selectIsProfessionalValid = createSelector(
    selectProfessionalSection,
    section => section.valid
  );
