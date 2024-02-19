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
      this.userService.setUsername(this.formularioLogin.get("username")?.value);
      this.userService.setToken(response.token);

      await this.router.navigateByUrl("");
    } else {
      this.formularioLogin.reset();
    }
  }

  async onSubmitReg() {
    if (this.formularioReg.get("password")?.value === this.formularioReg.get("repeatPassword")?.value) {
      // Las contraseñas coinciden, proceder con el envío
      const datosRegistro = new Login(
        this.formularioReg.get("username")?.value,
        this.formularioReg.get("password")?.value
      );

      // Lógica para enviar los datos de registro al servidor
      this.passwordMismatch = false; // Reiniciar la variable de error

      await this.router.navigate(["registro"], {
        queryParams: { datosRegistro: JSON.stringify(datosRegistro) }
      });
    } else {
      // Las contraseñas no coinciden
      this.passwordMismatch = true;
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
