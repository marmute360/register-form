import { createAction, props } from '@ngrx/store';
import { IResidencial } from '../../interfaces/residential.interface';
import { IProfessional } from '../../interfaces/professional.interface';
import { Ipersonal } from '../../interfaces/personal.interface';

// ---- RESIDENTIAL ----
export const loadCep = createAction(
  '[Form] Load Cep',
  props<{ cep: string }>()
);

export const setResidentialData = createAction(
  '[Form] Set Residential Data',
  props<{ residentialData: IResidencial; valid: boolean }>()
);

export const loadCepFailure = createAction(
  '[Form] Load Cep Failure',
  props<{ error: any }>()
);

// ---- PERSONAL ----
export const loadPersonalData = createAction('[Form] Load Personal Data');

export const setPersonalData = createAction(
  '[Form] Set Personal Data',
  props<{ personalData: Ipersonal; valid: boolean }>()
);

export const loadPersonalDataFailure = createAction(
  '[Form] Load Personal Failure',
  props<{ error: any }>()
);

// ---- PROFESSIONAL ----
export const loadProfessionalData = createAction('[Form] Load Professional Data');

export const setProfessionalData = createAction(
  '[Form] Set Professional Data',
  props<{ professionalData: IProfessional; valid: boolean }>()
);

export const loadProfessionalDataFailure = createAction(
  '[Form] Load Professional Failure',
  props<{ error: any }>()
);

