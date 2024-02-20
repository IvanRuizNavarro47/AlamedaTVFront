// Ejemplo de un servicio en Angular

import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {catchError, firstValueFrom, map, Observable, throwError} from 'rxjs';
import {CanalDTO} from "../core/dto/CanalDTO";
import {OlvidoPasswordDTO} from "../core/dto/OlvidoPasswordDTO";
import {LoginComponent} from "./login.component";
import {Login} from "../core/modelos/Login";
import {Router, RouterLink} from "@angular/router";

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private loginUrl = '/api/login_check';
  private registroUrl = '/api/auth/register';
  private olvidoPassUrl = '/api/auth/recContrasena';
  private cambiarPassUrl = '/api/auth/cambiarContrasena';
  private verfCuentaUrl = '/api/auth/verificarCuenta';
  private tokenKey = 'token';
  private token: string | null = null;
  private tokenKeyCambioPassword = 'tokenCambioPassword';
  private tokenCambioPassword: string | null = null;
  private username: string = "";
  private id: number = 0;
  private readonly usernameKey = 'username';

  constructor(private http: HttpClient, private router: Router) {}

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

  verificarCuenta(username: string | null): Observable<any> {
    // Encabezados de la petición
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    });

    // Convertir el objeto a JSON
    const body = {'username': '' + username + ''};

    // Realizar la petición POST y convertir la respuesta en un observable
    return this.http.post(this.verfCuentaUrl, body, { headers }).pipe(
      map((response: any) => {
        console.log('Respuesta exitosa:', response);
        return response;
      }),
      catchError((error: any) => {
        console.error('Error en la petición:', error);
        return throwError(error);
      })
    );
  }

  olvPassword(olvidoPassword: OlvidoPasswordDTO): Observable<any> {
    // Encabezados de la petición
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    });

    // Convertir el objeto a JSON
    const body = JSON.stringify(olvidoPassword);

    console.log("El body tiene estos datos: ", body)

    // Realizar la petición POST y convertir la respuesta en un observable
    return this.http.post(this.olvidoPassUrl, body, { headers }).pipe(
      map((response: any) => {
        console.log('Respuesta exitosa:', response);
        return response;
      }),
      catchError((error: any) => {
        console.error('Error en la petición:', error);
        return throwError(error);
      })
    );
  }

  cambiarPassword(cambiarPassword: Login): Observable<any> {
    // Encabezados de la petición
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    });

    // Convertir el objeto a JSON
    const body = JSON.stringify(cambiarPassword);

    console.log("El body tiene estos datos: ", body)

    // Realizar la petición POST y convertir la respuesta en un observable
    return this.http.post(this.cambiarPassUrl, body, { headers }).pipe(
      map((response: any) => {
        console.log('Respuesta exitosa:', response);
        return response;
      }),
      catchError((error: any) => {
        console.error('Error en la petición:', error);
        return throwError(error);
      })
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
      let token = localStorage.getItem('token');
      return !!(token && token != '');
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

  logout(){
    localStorage.clear();
    this.router.navigate(['login']);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  setToken(token: string) {
    localStorage.setItem(this.tokenKey, token);
  }

  getTokenCambioPassword(): string | null {
    return localStorage.getItem(this.tokenKeyCambioPassword);
  }

  setTokenCambioPassword(token: string) {
    localStorage.setItem(this.tokenKeyCambioPassword, token);
  }

  setUsername(username: string) {
    localStorage.setItem(this.usernameKey, username);
  }

  getUsername(): string | null {
    return localStorage.getItem(this.usernameKey);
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

  autorizarPeticion(){
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + localStorage.getItem('token'),
    });

    return {headers:headers}
  }
}
