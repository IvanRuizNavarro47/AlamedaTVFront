import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';  // Importa el Router

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent implements OnInit {

  constructor(private router: Router) { }  // Inyecta el Router en el constructor

  ngOnInit() {}

  navigateToLogin() {
    // Utiliza el método navigate del router para navegar al componente de login
    this.router.navigate(['/login']);
  }
}
