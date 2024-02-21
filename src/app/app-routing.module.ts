import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import {LoginComponent} from "./login/login.component";
import {RegistroComponent} from "./registro/registro.component";
import {InicioComponent} from "./public/inicio/inicio.component";
import {CanalComponent} from "./public/canal/canal.component";
import {OlvidoPasswordComponent} from "./olvido-password/olvido-password.component";
import {CambiarPasswordComponent} from "./cambiar-password/cambiar-password.component";
import {VerificarCuentaComponent} from "./verificar-cuenta/verificar-cuenta.component";
import { VideoComponent } from './public/video/video.component';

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
  {path: 'recPassword', component: OlvidoPasswordComponent, pathMatch: 'full'},
  {path: 'verificarCuenta', component: VerificarCuentaComponent, pathMatch: 'full'},
  { path: 'cambiarPassword/:token', component: CambiarPasswordComponent, pathMatch: 'full' },
  {path: 'inicio', component: InicioComponent, pathMatch: 'full'},
  { path: '',  component:InicioComponent },
  { path: 'canal/:id', component:CanalComponent },
  {path: 'video', component: VideoComponent, pathMatch: 'full'},
];


@NgModule({
  imports: [RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
