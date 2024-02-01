import { Component, AfterViewInit, ElementRef, Renderer2 } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from "@angular/forms";
import { AuthService } from "./login.service";
import { Router } from "@angular/router";
import { Login } from "../core/modelos/Login";

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements AfterViewInit {

  formularioLogin: FormGroup;
  formularioReg: FormGroup;
  currentUsername: any;
  passwordMismatch: boolean = false; // Variable para controlar la validación de contraseña repetida

  constructor(private el: ElementRef, private renderer: Renderer2, private userService: AuthService, private router: Router, private fb: FormBuilder) {

    this.formularioLogin = this.fb.group({
      username: new FormControl(),
      password: new FormControl()
    });

    this.formularioReg = this.fb.group({
      username: new FormControl(),
      password: new FormControl(),
      repeatPassword: new FormControl()
    });

  }

  async onSubmitLogin() {
    const datosLogin = new Login(this.formularioLogin.get("username")?.value, this.formularioLogin.get("password")?.value);

    console.log("Login Data:", datosLogin);

    const response = await this.userService.login(JSON.stringify(datosLogin));

    console.log("Login Response:", response);

    if (response.token != null) {
      this.userService.setId(response.id);
      this.currentUsername = this.formularioLogin.value.username;
      this.userService.setUsername(this.currentUsername);

      await this.router.navigateByUrl("");
    } else {
      this.formularioLogin.reset();
    }
  }


  async onSubmitReg() {
    if (this.formularioReg.valid) {
      const password = this.formularioReg.value.password;
      const repeatPassword = this.formularioReg.value.repeatPassword;

      if (password === repeatPassword) {
        // Las contraseñas coinciden, proceder con el envío
        const datosRegistro = {
          username: this.formularioReg.value.username,
          password: this.formularioReg.value.password,
          // Otros campos si es necesario
        };

        // Lógica para enviar los datos de registro al servidor
        this.passwordMismatch = false; // Reiniciar la variable de error
      } else {
        // Las contraseñas no coinciden
        this.passwordMismatch = true;
      }
    } else {
      // El formulario no es válido, puedes mostrar un mensaje o realizar alguna acción
    }
  }

  ngAfterViewInit() {
    // Usar Angular Renderer en lugar de jQuery
    const toggleElement = this.el.nativeElement.querySelector('.toggle');
    const containerElement = this.el.nativeElement.querySelector('.container');

    this.renderer.listen(toggleElement, 'click', () => {
      this.renderer.addClass(containerElement, 'active');
    });

    const closeElement = this.el.nativeElement.querySelector('.close');
    this.renderer.listen(closeElement, 'click', () => {
      this.renderer.removeClass(containerElement, 'active');
    });
  }
}
