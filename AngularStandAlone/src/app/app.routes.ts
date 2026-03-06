import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { Alumnos } from './Components/alumnos/alumnos';
import { AlumnoForm } from './Components/alumno-form/alumno-form';


export const routes: Routes = [
    {path: "alumnos", component:Alumnos},
    {path: "form", component:AlumnoForm}
];
