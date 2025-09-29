import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IviaCep } from '../../../interfaces/viacep.interface';

@Injectable({
  providedIn: 'root'
})
export class CepService {
  private cepApiUrl = 'https://viacep.com.br/ws/';

  constructor(private http: HttpClient) {}

  buscarPorCep(cep: string): Observable<IviaCep> {
    return this.http.get<IviaCep>(`${this.cepApiUrl}${cep}/json/`);
  }

}
