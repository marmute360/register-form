import { createAction, props } from '@ngrx/store';
import { IResidencial } from '../../interfaces/residential.interface';
import { IProfessional } from '../../interfaces/professional.interface';
import { Ipersonal } from '../../interfaces/personal.interface';

export const loadCep = createAction(
  '[Form] Load Cep',
  props<{ cep: string }>()
);

export const setResidentialData = createAction(
  '[Form] Set Residential Data',
  props<IResidencial>()
);

export const loadCepFailure = createAction(
  '[Form] Load Cep Failure',
  props<{ error: any }>()
);

export const loadPersonalData = createAction('[Form] Load Personal data');

export const setPersonalData = createAction(
    '[Form] Set Personal data',
    props<{personalData: Ipersonal}>()
);

export const loadPersonalDataFailure = createAction(
  '[Form] Load Personal Failure',
  props<{ error: any }>()
);

export const loadProfessionalData = createAction('[Form] Load Professional data');

export const setProfessionalData = createAction(
    '[Form] Set Professional data',
    props<{professionalData: IProfessional}>()
);

export const loadProfessionalDataFailure = createAction(
  '[Form] Load Professional Failure',
  props<{ error: any }>()
);

