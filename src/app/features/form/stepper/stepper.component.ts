import { Component, DestroyRef, inject, Inject } from '@angular/core';
import { Validators, FormGroup, NonNullableFormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatStepper, MatStepperModule } from '@angular/material/stepper';
import { ReactiveFormsModule } from '@angular/forms';
//Ngrx
import * as FormActions from '../../../store/actions/form.actions'; 
import { selectResidentialData } from '../../../store/selectors/form.selector';
import { Store } from '@ngrx/store';
//Services
import { ProfessionService } from '../services/profession.service';
//Interface
import { IProfessional } from '../../../interfaces/professional.interface';
//Validators
import { FormValidator } from '../../../shared/validators/form.validators';
import { StepperForm } from '../../../interfaces/stepper-form.interface';
import { IResidencial } from '../../../interfaces/residential.interface';
//Pipes
import { MaskPipe } from '../../../shared/pipes/mask.pipe';

@Component({
  selector: 'app-stepper-form',
  standalone: true,
  imports: [
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatOptionModule,
    MatStepperModule,
    ReactiveFormsModule,
    MaskPipe
  ],
  templateUrl: './stepper.component.html',
  styleUrls: ['./stepper.component.scss']
})

export class StepperComponent {

  //Injections
  private fb = inject(NonNullableFormBuilder);
  public store = inject(Store);
  private router = inject(Router);
  private professionService = inject(ProfessionService);
  private destroyRef = inject(DestroyRef)

  //Variables
  public cepMode: boolean = false;
  professions = toSignal(this.professionService.professions(), { initialValue:[] });
  public stepperForm: FormGroup<StepperForm> = this.fb.group({
    personalData: this.fb.group({
      fullName: this.fb.control('', Validators.required),
      phone: this.fb.control('', [Validators.required, FormValidator.cellValid]),
      bornDate: this.fb.control('', [FormValidator.bornDate, Validators.required]),
      cpf: this.fb.control('', [Validators.required, FormValidator.cpfValid]),
    }),
    residentialData: this.fb.group({
      street: this.fb.control('', Validators.required),
      district: this.fb.control('', Validators.required),
      city: this.fb.control('', Validators.required),
      state: this.fb.control('', Validators.required),
      cep: this.fb.control('', Validators.required),
    }),
    professionalData: this.fb.group({
      professionName: this.fb.control('', Validators.required),
      company: this.fb.control('', Validators.required),
      wage: this.fb.control('', [Validators.required, Validators.min(0), FormValidator.salaryValid]),
    }),
  });


  ngOnInit() {
    this.storeSubscriptions();
  }

  errorHandling = (form: string, control: string, error: string) => {
    const controlValue = this.stepperForm.get(form + '.' + control);
    return controlValue?.hasError(error) && controlValue?.touched;
  }

  storeSubscriptions() {
    this.store.select(selectResidentialData)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((data) => {
        if (data) {
          this.stepperForm.controls.residentialData.patchValue(data);
        }
      });
  }

  get personalDataControl(): FormGroup {
    return this.stepperForm.get('personalData') as FormGroup;
  }

  get residentialDataControl(): FormGroup {
    return this.stepperForm.get('residentialData') as FormGroup;
  }

  get professionalDataControl(): FormGroup {
    return this.stepperForm.get('professionalData') as FormGroup;
  }


  nextStep(stepper: MatStepper) {
  const currentStep = stepper.selectedIndex;
  let currentControl!: FormGroup;
  let currentFormValues: any;

  switch (currentStep) {
    case 0:
      currentControl = this.personalDataControl;
      currentFormValues = this.personalDataControl.value;
      this.store.dispatch(FormActions.setPersonalData({
        personalData: this.personalDataControl.value,
        valid: this.personalDataControl.valid
      }));
      break;
    case 1:
      currentControl = this.residentialDataControl;
      currentFormValues = this.residentialDataControl.value;
     
      this.store.dispatch(FormActions.setResidentialData({
        residentialData: this.residentialDataControl.value,
        valid: this.residentialDataControl.valid
      }));
      break;
    case 2:
      currentControl = this.professionalDataControl;
      currentFormValues = this.professionalDataControl.value;
      this.store.dispatch(FormActions.setProfessionalData({
        professionalData: this.professionalDataControl.value,
        valid: this.professionalDataControl.valid
      }));

      if (currentControl.valid) {
        this.router.navigate(['summary']);
      } else {
        this.showValidationErrors(currentControl);
      }
      break;
  }

  if (currentControl && currentControl.valid) {
    stepper.next();  
  } else {
    this.showValidationErrors(currentControl);
  }
}

  showValidationErrors(control: FormGroup) {
    Object.keys(control.controls).forEach((controlName) => {
      const fieldControl = control.get(controlName);
      if (fieldControl?.invalid) {
        fieldControl.markAsTouched();
      }
    });
  }

  onCepChange() {
    const cep = this.stepperForm.get('residentialData')?.get('cep')?.value;
    if (cep) {
      this.store.dispatch(FormActions.loadCep({ cep }));
    }
  }
}
