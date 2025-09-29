import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { jsPDF } from 'jspdf';
import { FormState } from '../../../store/reducers/form.reducer';  


import * as FormActions from '../../../store/actions/form.actions';
import { MatCardModule } from '@angular/material/card';  
import { MatButtonModule } from '@angular/material/button';  
import { CommonModule } from '@angular/common'; 
import { FormsModule, ReactiveFormsModule } from '@angular/forms'; 
import { Ipersonal } from '../../../interfaces/personal.interface';
import { IResidencial } from '../../../interfaces/residential.interface';
import { IProfessional } from '../../../interfaces/professional.interface';
import { combineLatest } from 'rxjs';
import { selectPersonalData, selectProfessionalData, selectResidentialData } from '../../../store/selectors/form.selector';

export interface AppState {
  form: FormState; 
}


@Component({
  selector: 'app-summary',
  standalone: true,
  imports:[
     CommonModule, 
    MatCardModule,  
    MatButtonModule, 
    FormsModule,
    ReactiveFormsModule,
  ],
  templateUrl: './summary.component.html',
  styleUrls: ['./summary.component.scss']
})


export class SummaryComponent implements OnInit {
  personalData!: Ipersonal;
  residentialData!: IResidencial;
  professionalData!: IProfessional;

  constructor(private store: Store<AppState>) {}

  ngOnInit(): void {
    combineLatest([
      this.store.select(selectPersonalData),
      this.store.select(selectResidentialData),
      this.store.select(selectProfessionalData)
    ]).subscribe(([personal, residential, professional]) => {
      this.personalData = personal;
      this.residentialData = residential;
      this.professionalData = professional;
    });

  }

exportToPDF() {
  const doc = new jsPDF();

  const primaryColor = "#5C4D7D";  
  const secondaryColor = "#3700b3";
  const backgroundColor = "#f9f9f9";  
  const textColor = "#333";  
  const errorColor = "#E74C3C";  

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(18);
  doc.setTextColor(primaryColor); 
  doc.text('Resumo de Cadastro', 14, 20);

  doc.setDrawColor(primaryColor);
  doc.line(14, 25, 195, 25);

  doc.setFontSize(14);
  doc.setTextColor(textColor);  
  doc.text('Dados Pessoais', 14, 40);
  doc.setFontSize(12);
  doc.text(`Nome Completo: ${this.personalData.fullName}`, 14, 50);
  doc.text(`Telefone: ${this.personalData.phone}`, 14, 60);
  doc.text(`Data de Nascimento: ${this.personalData.bornDate}`, 14, 70);
  doc.text(`CPF: ${this.personalData.cpf}`, 14, 80);

  doc.setFontSize(14);
  doc.setTextColor(textColor);
  doc.text('Endereço Residencial', 14, 100);
  doc.setFontSize(12);
  doc.text(`Endereço: ${this.residentialData.street}`, 14, 110);
  doc.text(`Bairro: ${this.residentialData.district}`, 14, 120);
  doc.text(`Cidade: ${this.residentialData.city}`, 14, 130);
  doc.text(`Estado: ${this.residentialData.state}`, 14, 140);
  doc.text(`CEP: ${this.residentialData.cep}`, 14, 150);

  doc.setFontSize(14);
  doc.setTextColor(textColor);
  doc.text('Dados Profissionais', 14, 170);
  doc.setFontSize(12);
  doc.text(`Profissão: ${this.professionalData.professionName}`, 14, 180);
  doc.text(`Empresa: ${this.professionalData.company}`, 14, 190);
  doc.text(`Salário: ${this.professionalData.wage}`, 14, 200);

  doc.setFontSize(10);
  doc.setTextColor(secondaryColor);
  doc.text("© 2025 Empresa Candidaturas", 14, 280);

  doc.save('resumo_cadastro.pdf');
}

}
