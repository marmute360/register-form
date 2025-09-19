import { createReducer, on } from '@ngrx/store';
import * as FormActions from '../actions/form.actions';
import { IProfessional } from '../../interfaces/professional.interface';
import { IResidencial } from '../../interfaces/residential.interface';
import { Ipersonal } from '../../interfaces/personal.interface';

export interface FormState {
  personalData: Ipersonal;
  residentialData: IResidencial;
  professionalData: IProfessional;
  error: any;
}

export const initialState: FormState = {
  personalData: { fullName: '', phone: '', bornDate: '', cpf: '' },
  residentialData: { street: '', cep: '', district: '', city: '', state: '' },
  professionalData: { professionName: '', company: '', wage: 0 },  
  error: null
};
export const formReducer = createReducer(
  initialState,
  on(FormActions.setPersonalData, (state, { personalData }) => ({
    ...state,
    personalData: personalData
  })),  
  
  on(FormActions.setProfessionalData, (state, { professionalData }) => ({
    ...state,
    professionalData: professionalData
  })),

  on(FormActions.setResidentialData, (state, residentialData) => ({
    ...state,
    residentialData: residentialData
  })),
  on(FormActions.loadCepFailure, (state, { error }) => ({
    ...state,
    error
  })),
);

