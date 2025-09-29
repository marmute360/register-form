import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatStepper, MatStepperModule } from '@angular/material/stepper';
import { StoreModule } from '@ngrx/store';
import * as FormActions from '../../../store/actions/form.actions';
import { StepperComponent } from './stepper.component';
import { ProfessionService } from '../services/profession.service';
import { of } from 'rxjs';


class MockProfessionService {
  professions() {
    return of([
      { professionName: 'Developer' },
      { professionName: 'Designer' },
      { professionName: 'Manager' }
    ]);
  }
}

describe('StepperComponent', () => {
  let component: StepperComponent;
  let fixture: ComponentFixture<StepperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatOptionModule,
        MatStepperModule,
        StoreModule.forRoot({})
      ],
      providers: [
        { provide: ProfessionService, useClass: MockProfessionService } // ✅ usa o mock
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(StepperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize the form', () => {
    expect(component.stepperForm).toBeTruthy();
    expect(component.personalDataControl).toBeTruthy();
    expect(component.residentialDataControl).toBeTruthy();
    expect(component.professionalDataControl).toBeTruthy();
  });

it('should load professions from mocked service', () => {
  const profs = component.professions();
  expect(profs.length).toBe(3);
  expect(profs[0].professionName).toBe('Developer');
});

it('should dispatch setPersonalData action when nextStep is called', () => {
  const dispatchSpy = spyOn(component.store, 'dispatch');

  const formValues = {
    fullName: 'Raphael Marmute',
    phone: '(11) 99999-9999',
    bornDate: '01/01/1980',
    cpf: '13736261780'
  };

  component.personalDataControl.setValue(formValues);
  component.personalDataControl.updateValueAndValidity();

  expect(component.personalDataControl.valid).toBeTrue(); 

  const mockStepper = { selectedIndex: 0, next: jasmine.createSpy() } as unknown as MatStepper;
  component.nextStep(mockStepper);

  expect(dispatchSpy).toHaveBeenCalledWith(
    FormActions.setPersonalData({
      personalData: formValues,
      valid: component.personalDataControl.valid
    })
  );
  expect(mockStepper.next).toHaveBeenCalled();
});

  it('should dispatch setResidentialData action when nextStep is called', () => {
    const dispatchSpy = spyOn(component.store, 'dispatch');
    const formValues = {
      street: 'Rua Teste',
      district: 'Centro',
      city: 'Rio de Janeiro',
      state: 'RJ',
      cep: '20000-000'
    };
    component.residentialDataControl.setValue(formValues);
    component.residentialDataControl.updateValueAndValidity();

    const mockStepper = { selectedIndex: 1, next: jasmine.createSpy() } as unknown as MatStepper;
    component.nextStep(mockStepper);

    expect(dispatchSpy).toHaveBeenCalledWith(
      FormActions.setResidentialData({
        residentialData: formValues,
        valid: component.residentialDataControl.valid
      })
    );
    expect(mockStepper.next).toHaveBeenCalled();
  });

  it('should dispatch setProfessionalData action when nextStep is called', () => {
    const dispatchSpy = spyOn(component.store, 'dispatch');
    const formValues = {
      professionName: 'Desenvolvedor',
      company: 'Tech',
      wage: 'R$50000,00', 
    };
    component.professionalDataControl.setValue(formValues);
    component.professionalDataControl.updateValueAndValidity();

    const mockStepper = { selectedIndex: 2, next: jasmine.createSpy() } as unknown as MatStepper;
    component.nextStep(mockStepper);

    expect(dispatchSpy).toHaveBeenCalledWith(
      FormActions.setProfessionalData({
        professionalData: formValues,
        valid: component.professionalDataControl.valid
      })
    );
    expect(mockStepper.next).toHaveBeenCalled();
  });

  it('should handle form validation and show errors', () => {
    component.personalDataControl.controls['fullName'].setValue('');
    component.personalDataControl.updateValueAndValidity();

    const mockStepper = { selectedIndex: 0, next: jasmine.createSpy() } as unknown as MatStepper;
    component.nextStep(mockStepper);

    expect(component.personalDataControl.controls['fullName'].valid).toBeFalse();
  });
});
