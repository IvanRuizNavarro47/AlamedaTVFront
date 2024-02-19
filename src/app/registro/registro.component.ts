import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from "@angular/router";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";
import { UsuarioDTO } from "../core/dto/UsuarioDTO";
import { CanalDTO } from "../core/dto/CanalDTO";
import { AuthService } from "../login/login.service";
import {formatDate} from "@angular/common";

@Component({
  selector: 'app-registro',
  templateUrl: './registro.component.html',
  styleUrls: ['./registro.component.css'],
})
export class RegistroComponent implements OnInit {

  datosRegistro: any;
  formularioReg: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private router: Router,
    private userService: AuthService
  ) {
    this.formularioReg = this.fb.group({
      nombre: new FormControl(),
      apellidos: new FormControl(),
      fechaNacimiento: new FormControl(),
      foto: new FormControl(),
      email: new FormControl(),
      descripcion: new FormControl()
    });
  }

  ngOnInit() {
    // Acceder directamente a los parámetros de la URL
    this.datosRegistro = this.route.snapshot.queryParams['datosRegistro'];
  }

  async onSubmitReg()
  {
    const queryParams = this.route.snapshot.queryParams;

    if (queryParams && queryParams['datosRegistro']) {
      const datosRegistro = JSON.parse(queryParams['datosRegistro']);

      // Formatear la fecha en el formato dd/MM/yyyy
      const fechaNacimiento = formatDate(
        this.formularioReg.get("fechaNacimiento")?.value,
        'dd/MM/yyyy',
        'en-US' // Opcional: especifica la configuración regional deseada
      );

      const usuario: UsuarioDTO = new UsuarioDTO(
          datosRegistro.username,
          datosRegistro.password,
          this.formularioReg.get("email")?.value,
          "USUARIO",
          this.formularioReg.get("nombre")?.value,
          this.formularioReg.get("apellidos")?.value,
          fechaNacimiento // Usar la fecha formateada
        );

        const canal: CanalDTO = new CanalDTO(
          this.formularioReg.get("descripcion")?.value,
          this.formularioReg.get("foto")?.value,
          usuario
        );

        console.log("Datos a registrar", canal);

        // Ahora puedes utilizar los datos para enviar la solicitud al servidor

        const respuesta = this.userService.registroUsuario(canal);

        console.log("Respuesta de la petición: ", respuesta)

        await this.router.navigateByUrl("/login");
      } else {
        console.error("Datos de registro no encontrados en los parámetros de la URL.");
    }
  }
}
