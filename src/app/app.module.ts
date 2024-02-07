import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';

import { IonicModule, IonicRouteStrategy } from '@ionic/angular';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { InicioComponent } from './public/inicio/inicio.component';
import { HeaderComponent } from './core/shared/header/header.component';
import { FooterComponent } from './core/shared/footer/footer.component';
import { HttpClientModule } from '@angular/common/http';
import { EtiquetaService } from './public/inicio/etiqueta.service';
import { VideoService } from './public/inicio/video.service';
import { CanalComponent } from './public/canal/canal.component';
import { CanalService } from './public/canal/canal.service';
import { LoginComponent } from "./login/login.component";
import {RegistroComponent} from "./registro/registro.component";
import {ReactiveFormsModule} from "@angular/forms";

@NgModule({
  declarations: [
    AppComponent,
    InicioComponent,
    HeaderComponent,
    FooterComponent,
    CanalComponent,
    LoginComponent,
    RegistroComponent
  ],
  imports: [
    BrowserModule,
    IonicModule.forRoot(),
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule
  ],
  providers: [/*EtiquetaService, CanalService, VideoService,*/{ provide: RouteReuseStrategy, useClass: IonicRouteStrategy }],
  bootstrap: [AppComponent]
})


export class AppModule {

}
