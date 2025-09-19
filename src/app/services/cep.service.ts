import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IProfessional } from '../interfaces/professional.interface';

@Injectable({
  providedIn: 'root'
})
export class CepService {
  private cepApiUrl = 'https://viacep.com.br/ws/';

  constructor(private http: HttpClient) {}

  buscarPorCep(cep: string): Observable<any> {
    return this.http.get<any>(`${this.cepApiUrl}${cep}/json/`);
  }

}
