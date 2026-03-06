import { Component, Injectable } from '@angular/core';
import { AlumnoService } from '../../Services/alumno-service';
import { Observable } from 'rxjs';
import { AlumnoModel } from '../../Interfaces/AlumnoModel';


@Component({
  selector: 'app-alumnos',
  imports: [],
  templateUrl: './alumnos.html',
  styleUrl: './alumnos.css',
})
export class Alumnos {


  alumnos : AlumnoModel[] = [];

  constructor(private AlumnoService : AlumnoService){}

  ngOnInit() : void{
    this.GetAll();
  }

  GetAll() {
   this.AlumnoService.GetAll().subscribe(
      data=> {
        this.alumnos = data
      },
      error => {
        console.error(error);
      }
    );
  }

}
