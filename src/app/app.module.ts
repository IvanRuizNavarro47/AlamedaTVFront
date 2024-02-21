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
import { LoginComponent } from "./login/login.component";
import {RegistroComponent} from "./registro/registro.component";
import {ReactiveFormsModule} from "@angular/forms";
import {CanalService} from "./public/canal/canal.service";
import {OlvidoPasswordComponent} from "./olvido-password/olvido-password.component";
import {CambiarPasswordComponent} from "./cambiar-password/cambiar-password.component";
import {VerificarCuentaComponent} from "./verificar-cuenta/verificar-cuenta.component";
import { VideoComponent } from './public/video/video.component';

@NgModule({
  declarations: [
    AppComponent,
    InicioComponent,
    HeaderComponent,
    FooterComponent,
    CanalComponent,
    LoginComponent,
    RegistroComponent,
    OlvidoPasswordComponent,
    CambiarPasswordComponent,
    VerificarCuentaComponent,
    VideoComponent
  ],
  imports: [
    BrowserModule,
    IonicModule.forRoot(),
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule
  ],
  providers: [{ provide: RouteReuseStrategy, useClass: IonicRouteStrategy }],
  bootstrap: [AppComponent]
})


export class AppModule {

}
