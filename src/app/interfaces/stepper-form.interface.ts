import { FormControl, FormGroup } from '@angular/forms';

export interface StepperForm {
  personalData: FormGroup<{
    fullName: FormControl<string>;
    phone: FormControl<string>;
    bornDate: FormControl<string>;
    cpf: FormControl<string>;
  }>;
  residentialData: FormGroup<{
    street: FormControl<string>;
    district: FormControl<string>;
    city: FormControl<string>;
    state: FormControl<string>;
    cep: FormControl<string>;
  }>;
  professionalData: FormGroup<{
    professionName: FormControl<string>;
    company: FormControl<string>;
    wage: FormControl<string>;
  }>;
}
