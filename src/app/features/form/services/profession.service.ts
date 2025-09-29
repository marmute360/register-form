import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { IProfessional } from '../../../interfaces/professional.interface';

@Injectable({
  providedIn: 'root'
})
export class ProfessionService {

  constructor(private http: HttpClient) {}

professions(): Observable<IProfessional[]> {
  return of([
    { professionName: 'Developer' },
    { professionName: 'Designer' },
    { professionName: 'Manager' },
    { professionName: 'BI'},
    { professionName: 'DB' }

  ]);
}
}
