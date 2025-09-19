import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SummaryComponent } from './summary.component';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';

describe('SummaryComponent', () => {
  let component: SummaryComponent;
  let fixture: ComponentFixture<SummaryComponent>;
  let store: MockStore;
  const initialState = {
    form: {
      personalData: { fullName: 'Raphael Marmute', phone: '123456789', bornDate: '01/01/1990', cpf: '123.456.789-00' },
      residentialData: { street: 'Estrada dos Bandeirantes', district: 'Centro', city: 'São Paulo', state: 'SP', cep: '01234-567' },
      professionalData: { professionName: 'Developer', company: 'Tech Co.', wage: 'R$5000,00' }
    }
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        ReactiveFormsModule,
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
  });

  it('should display residential data', () => {
    expect(component.residentialData.street).toBe('Estrada dos Bandeirantes');
  });
});
