import { Component, OnInit } from '@angular/core';
import {AuthService} from "../login/login.service";

@Component({
  selector: 'app-verificar-cuenta',
  templateUrl: './verificar-cuenta.component.html',
  styleUrls: ['./verificar-cuenta.component.css'],
})
export class VerificarCuentaComponent  implements OnInit {

  constructor(private userService: AuthService) { }

  ngOnInit() {

    const username = this.userService.getUsername();

    console.log(username);

    // Llamada al método verificarCuenta que devuelve un Observable
    this.userService.verificarCuenta(username).subscribe(
      (response) => {
        console.log('Respuesta exitosa:', response);
        // Maneja la respuesta aquí, por ejemplo, puedes redirigir al usuario o mostrar un mensaje de éxito.
      },
      (error) => {
        console.error('Error en la petición:', error);
        // Maneja el error aquí, por ejemplo, puedes mostrar un mensaje de error al usuario.
      }
    );
  }

}
