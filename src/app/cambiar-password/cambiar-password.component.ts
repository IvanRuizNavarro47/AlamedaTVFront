import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { AuthService } from "../login/login.service";
import { firstValueFrom } from "rxjs";
import { Login } from "../core/modelos/Login";

@Component({
  selector: 'app-cambiar-password',
  templateUrl: './cambiar-password.component.html',
  styleUrls: ['./cambiar-password.component.css'],
})
export class CambiarPasswordComponent implements OnInit {
  formCambiarPassword: FormGroup;
  token!: string;

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) {
    this.formCambiarPassword = this.fb.group({
      password: new FormControl(),
      repeatPassword: new FormControl(),
    });
  }

  ngOnInit() {
    // Obtener el token almacenado en el servicio AuthService
    this.token = this.authService.getTokenCambioPassword()?.toString() || '';

    console.log(this.token);

    if(this.token != null && this.token != ""){
      // Comprobar si el token de la ruta coincide con el token almacenado
      const tokenFromRoute = this.authService.getTokenCambioPassword();
      console.log(tokenFromRoute);
      if (tokenFromRoute !== this.token) {
        // Los tokens no coinciden, manejar este caso según sea necesario
        console.error('El token de la ruta no coincide con el token almacenado.');
        // Redirigir a la página de inicio o mostrar un mensaje de error, etc.
        this.router.navigateByUrl(''); // Por ejemplo, redirigir a la página de inicio
      }
    }
  }

  async onSubmit() {
    const username = this.authService.getUsername();

    // Verificar si el nombre de usuario no es null
    if (username !== null) {
      const cambiarPassword: Login = new Login(
        username,
        this.formCambiarPassword.get("password")?.value || '' // Asignar un valor por defecto en caso de que el valor sea null
      );

      // Enviar la solicitud al servidor
      const respuesta = await firstValueFrom(this.authService.cambiarPassword(cambiarPassword));

      if (respuesta.token != null) {
        // El token se ha actualizado correctamente, manejar este caso según sea necesario
        console.log('La contraseña se ha cambiado exitosamente.');
        // Redirigir a la página de inicio o mostrar un mensaje de éxito, etc.
        await this.router.navigateByUrl('');
      }
    } else {
      // Manejar el caso en el que el nombre de usuario sea null
      console.log("El nombre de usuario es null");
    }
  }

}
