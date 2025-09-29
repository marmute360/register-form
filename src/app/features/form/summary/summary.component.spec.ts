import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SummaryComponent } from './summary.component';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { MatCardModule } from '@angular/material/card';

const initialState = {
  form: {
    personalData: { 
      data: { 
        fullName: 'Raphael Marmute', 
        phone: '123456789', 
        bornDate: '01/01/1990', 
        cpf: '123.456.789-00' 
      }, 
      valid: true 
    },
    residentialData: { 
      data: { 
        street: 'Estrada dos Bandeirantes', 
        district: 'Centro', 
        city: 'São Paulo', 
        state: 'SP', 
        cep: '01234-567' 
      }, 
      valid: true 
    },
    professionalData: { 
      data: { 
        professionName: 'Developer', 
        company: 'Tech Co.', 
        wage: 'R$5000,00' 
      }, 
      valid: true 
    },
    error: null
  }
};

describe('SummaryComponent', () => {
  let component: SummaryComponent;
  let fixture: ComponentFixture<SummaryComponent>;
  let store: MockStore;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        MatCardModule,
        SummaryComponent 
      ],
      providers: [
        provideMockStore({ initialState }) 
      ]
    }).compileComponents();

    store = TestBed.inject(MockStore);
    fixture = TestBed.createComponent(SummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display personal data', () => {
    expect(component.personalData.fullName).toBe('Raphael Marmute');
    expect(component.personalData.cpf).toBe('123.456.789-00');
  });

  it('should display residential data', () => {
    expect(component.residentialData.street).toBe('Estrada dos Bandeirantes');
    expect(component.residentialData.city).toBe('São Paulo');
  });

  it('should display professional data', () => {
    expect(component.professionalData.professionName).toBe('Developer');
    expect(component.professionalData.company).toBe('Tech Co.');
  });
});
