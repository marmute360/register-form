import { Component } from '@angular/core';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SubSink } from 'subsink';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatStepperModule } from '@angular/material/stepper';
import { ReactiveFormsModule } from '@angular/forms';
//Ngrx
import * as FormActions from '../../../store/actions/form.actions'; 
import { selectResidentialData } from '../../../store/selectors/form.selector';
import { select, Store } from '@ngrx/store';
//Services
import { ProfessionService } from '../../../services/profession.service';
//Interface
import { IProfessional } from '../../../interfaces/professional.interface';
//Pipes
import { MaskPipe } from '../../../pipes/mask.pipe';
//Validators
import { FormValidator } from '../../../validators/form.validators';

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

  private subSink = new SubSink();
  public professions!: IProfessional[];
  public cepMode: boolean = false;
  public stepperForm!: FormGroup;

  constructor(
    public fb: FormBuilder,
    public store: Store,
    public router: Router,
    public professionService: ProfessionService
  ) {}

  ngOnInit() {
    this.initForm();
    this.storeSubscriptions();
    this.serviceSubscriptions();
  }

  initForm() {
    this.stepperForm = this.fb.group({
      personalData: this.fb.group({
        fullName: ['', Validators.required],
        phone: ['', [Validators.required, FormValidator.cellValid]],
        bornDate: ['', [FormValidator.bornDate, Validators.required]],
        cpf: ['', [Validators.required, FormValidator.cpfValid]]
      }),
      residentialData: this.fb.group({
        street: ['', Validators.required],
        district: ['', Validators.required],
        city: ['', Validators.required],
        state: ['', Validators.required],
        cep: ['', [Validators.required]]
      }),
      professionalData: this.fb.group({
        professionName: ['', Validators.required],
        company: ['', Validators.required],
        wage: ['', [Validators.required, Validators.min(0), FormValidator.salaryValid]]
      })
    });
  }

  ngOnDetroy() {
    this.subSink.unsubscribe();
  }

errorHandling = (form: string, control: string, error: string) => {
  const controlValue = this.stepperForm.get(form + '.' + control);
  return controlValue?.hasError(error) && controlValue?.touched;
}

  storeSubscriptions() {

    this.subSink.add(
    this.store.select(selectResidentialData)
      .subscribe(data => {
        if (data) {
          this.stepperForm.get('residentialData')?.patchValue(data);
        }
    })
    )
  }

  serviceSubscriptions() {
    this.subSink.add(
      this.professionService.professions().subscribe(professions => {
        this.professions = professions
      })
    );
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


  nextStep(stepper: any) {
  const currentStep = stepper.selectedIndex;
  let currentControl!: FormGroup;
  let currentFormValues: any;

  switch (currentStep) {
    case 0:
      currentControl = this.personalDataControl;
      currentFormValues = this.personalDataControl.value;
      this.store.dispatch(FormActions.setPersonalData({ personalData: currentFormValues }));
      break;
    case 1:
      currentControl = this.residentialDataControl;
      currentFormValues = this.residentialDataControl.value;
      this.store.dispatch(FormActions.setResidentialData(currentFormValues));
      break;
    case 2:
      currentControl = this.professionalDataControl;
      currentFormValues = this.professionalDataControl.value;
      this.store.dispatch(FormActions.setProfessionalData({ professionalData: currentFormValues }));

      setTimeout(() => {
        if (currentControl.valid) {
          this.router.navigate(['summary']);
        } else {
          this.showValidationErrors(currentControl);
        }
      }, 500);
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
