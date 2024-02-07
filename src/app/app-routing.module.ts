import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import {LoginComponent} from "./login/login.component";
import {RegistroComponent} from "./registro/registro.component";
import {InicioComponent} from "./public/inicio/inicio.component";
import {CanalComponent} from "./public/canal/canal.component";

const routes: Routes = [
  {
    path: '',
    redirectTo: 'inicio',
    pathMatch: 'full'
  },
  {
    path: 'channel',
    redirectTo: 'canal',
    pathMatch: 'full'
  },
  {path: 'login', component: LoginComponent, pathMatch: 'full'},
  {path: 'registro', component: RegistroComponent, pathMatch: 'full'},
  {path: 'inicio', component: InicioComponent, pathMatch: 'full'},
  { path: '',  component:InicioComponent },
  { path: 'canal/:id', component:CanalComponent }
];


@NgModule({
  imports: [RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
