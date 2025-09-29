import { createReducer, on } from '@ngrx/store';
import * as FormActions from '../actions/form.actions';
import { IProfessional } from '../../interfaces/professional.interface';
import { IResidencial } from '../../interfaces/residential.interface';
import { Ipersonal } from '../../interfaces/personal.interface';

export interface FormSection<T> {
  data: T;
  valid: boolean;
}

export interface FormState {
  personalData: FormSection<Ipersonal>;
  residentialData: FormSection<IResidencial>;
  professionalData: FormSection<IProfessional>;
  error: any;
}

export const initialState: FormState = {
  personalData: { data: { fullName: '', phone: '', bornDate: '', cpf: '' }, valid: false },
  residentialData: { data: { street: '', cep: '', district: '', city: '', state: '' }, valid: false },
  professionalData: { data: { professionName: '', company: '', wage: '' }, valid: false },  
  error: null
};

export const formReducer = createReducer(
  initialState,
  
  on(FormActions.setPersonalData, (state, { personalData, valid }) => ({
    ...state,
    personalData: { data: personalData, valid }
  })),

  on(FormActions.setResidentialData, (state, { residentialData, valid }) => ({
    ...state,
    residentialData: { data: residentialData, valid }
  })),

  on(FormActions.setProfessionalData, (state, { professionalData, valid }) => ({
    ...state,
    professionalData: { data: professionalData, valid }
  })),

  on(FormActions.loadCepFailure, (state, { error }) => ({
    ...state,
    error
  }))
);

