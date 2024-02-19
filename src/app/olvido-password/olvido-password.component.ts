import { Component, OnInit } from '@angular/core';
import {FormBuilder, FormControl, FormGroup} from "@angular/forms";
import {ActivatedRoute, Router} from "@angular/router";
import {AuthService} from "../login/login.service";
import {formatDate} from "@angular/common";
import {OlvidoPasswordDTO} from "../core/dto/OlvidoPasswordDTO";
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-olvido-password',
  templateUrl: './olvido-password.component.html',
  styleUrls: ['./olvido-password.component.css'],
})
export class OlvidoPasswordComponent  implements OnInit {
  formOlvidoPassword: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private router: Router,
    private userService: AuthService
  ) {
    this.formOlvidoPassword = this.fb.group({
      username: new FormControl(),
      fechaNacimiento: new FormControl(),
      email: new FormControl(),
    });
  }

  ngOnInit() {
  }

  async onSubmit() {
    // Formatear la fecha en el formato dd/MM/yyyy
    const fechaNacimiento = formatDate(
      this.formOlvidoPassword.get("fechaNacimiento")?.value,
      'dd/MM/yyyy',
      'en-US' // Opcional: especifica la configuración regional deseada
    );

    const username = this.formOlvidoPassword.get("username")?.value;
    const email = this.formOlvidoPassword.get("email")?.value;

    // Verificar si el valor del nombre de usuario no es undefined
    if (username !== undefined) {
      const olvidoPassword: OlvidoPasswordDTO = new OlvidoPasswordDTO(
        username,
        email,
        fechaNacimiento // Usar la fecha formateada
      );

      // Enviar la solicitud al servidor
      const respuesta = await firstValueFrom(this.userService.olvPassword(olvidoPassword));

      if(respuesta.token != null){
        this.userService.setTokenCambioPassword(respuesta.token);
        this.userService.setUsername(username);
      }
    } else {
      console.error("El nombre de usuario es undefined.");
    }
  }

}
