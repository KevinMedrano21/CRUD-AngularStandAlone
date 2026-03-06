import { inject, Injectable } from '@angular/core';
import { AlumnoModel } from '../Interfaces/AlumnoModel';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';


@Injectable({
  providedIn: 'root',
})
export class AlumnoService {
  
  private http = inject(HttpClient);

  private url: string = "http://localhost:8080/api";

  constructor(){}
  
  GetAll() : Observable<AlumnoModel[]>{
    return this.http.get<AlumnoModel[]>(this.url);
  }

  
}
