import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatStepperModule } from '@angular/material/stepper';
import { StoreModule } from '@ngrx/store'; 
import * as FormActions from '../../../store/actions/form.actions'; 
import { of } from 'rxjs';
import { StepperComponent } from './stepper.component';
import { ProfessionService } from '../../../services/profession.service';

// Mock do ProfessionService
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
        { provide: ProfessionService, useClass: MockProfessionService }
      ]
    })
    .compileComponents();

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

  it('should populate the professions from service', () => {
    
    component.serviceSubscriptions();  
    expect(component.professions.length).toBeGreaterThan(0);
    expect(component.professions[0].professionName).toBe('Developer');
  });

  it('should dispatch setPersonalData action when nextStep is called', () => {
    const dispatchSpy = spyOn(component.store, 'dispatch');
    const formValues = { fullName: 'Raphael Marmute', phone: '(11) 99999-9999', bornDate: '01/01/1980', cpf: '123.456.789-00' };
    component.personalDataControl.setValue(formValues);
    component.nextStep({ selectedIndex: 0 });
    expect(dispatchSpy).toHaveBeenCalledWith(FormActions.setPersonalData({ personalData: formValues }));
  });

  it('should handle form validation and show errors', () => {
    component.personalDataControl.controls['fullName'].setValue('');
    component.nextStep({ selectedIndex: 0 });
    expect(component.personalDataControl.controls['fullName'].valid).toBeFalsy();
  });
});
