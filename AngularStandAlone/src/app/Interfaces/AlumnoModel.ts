import { DireccionModel } from "./DireccionModel"

export interface AlumnoModel{
    idAlumno : number,
    nombre : String,
    apellidoPaterno : String,
    apellidoMaterno : String,
    email : String,
    password : String 
    Direccion : DireccionModel
}