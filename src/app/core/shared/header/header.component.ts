import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {AuthService} from "../../../login/login.service";  // Importa el Router

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent implements OnInit {

  constructor(private router: Router, private userService: AuthService) { }  // Inyecta el Router en el constructor

  ngOnInit() {
  }

  validarUserLog(){
    return this.userService.isAuthenticated();
  }

  navigateToLogin() {
    // Utiliza el método navigate del router para navegar al componente de login
    this.router.navigate(['/login']);
  }

  cerrarSesion() {
    this.userService.logout()
  }
}
