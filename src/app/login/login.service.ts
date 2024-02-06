// Ejemplo de un servicio en Angular

import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {firstValueFrom, Observable} from 'rxjs';
import {CanalDTO} from "../core/dto/CanalDTO";

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private loginUrl = 'http://127.0.0.1:8000/api/login_check';
  private registroUrl = 'http://127.0.0.1:8000/api/auth/register';
  private tokenKey = 'token';
  private token: string | null = null;
  private username: string = "";
  private id: number = 0;


  constructor(private http: HttpClient) {}

  registroUsuario (canal:CanalDTO){

    // Encabezados de la petición
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    });


    // Convertir el objeto a JSON
    const body = JSON.stringify({'canal': canal});

    console.log("El body tiene estos datos: ", body)

    // Realizar la petición POST
    this.http.post(this.registroUrl, body, { headers }).subscribe(
      (response) => {
        console.log('Respuesta exitosa:', response);
      },
      (error) => {
        console.error('Error en la petición:', error);
      }
    );


  }

  login(formValue: any) {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    });

    return firstValueFrom(
      //this.http.post<any>('${this.Url}/login', formValue)
        this.http.post<any>(this.loginUrl, formValue, {headers})
    )
  }

  // Método para comprobar si el usuario está autenticado
  isAuthenticated(): boolean {
    // Verifica si el token está presente y no ha expirado
    // return !!this.token && !this.isTokenExpired(this.token);
    this.token = this.obtenerToken();
    return !!this.token;
  }

  // Método para verificar si un token ha expirado
  private isTokenExpired(token: string): boolean {
    // Aquí deberías implementar la lógica para verificar la expiración del token.
    // Por ejemplo, puedes usar bibliotecas como 'jwt-decode' para decodificar el token y
    // comprobar la fecha de expiración.

    // Devuelve false si el token no ha expirado, true si ha expirado.
    return false; // Simplemente para propósitos de demostración, debes implementar la lógica real.
  }

  iniciarSesion(token: string){
    localStorage.setItem(this.tokenKey, token);
  }

  cerrarSesion() {
    localStorage.removeItem(this.tokenKey);
  }

  obtenerToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  setUsername(username: string) {
    this.username = username;
  }

  getUsername(): string {
    return this.username;
  }

  setId(id: number) {
    this.id = id;
  }

  getId() {
    return this.id;
  }

  // getData(): Observable<any> {
  //   return this.http.get(`${this.apiUrl}/data`);
  // }
}
