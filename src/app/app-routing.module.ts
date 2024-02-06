import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { InicioComponent } from './public/inicio/inicio.component';
import { CanalComponent } from './public/canal/canal.component';

const routes: Routes = [
  { path: '',  component:InicioComponent },
  { path: 'canal/:id', component:CanalComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
