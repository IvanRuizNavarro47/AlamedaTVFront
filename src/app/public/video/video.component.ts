import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { VideoService } from './video.service';
import { YouTubePlayerModule } from "@angular/youtube-player";
import { AppRoutingModule } from '../../app-routing.module';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AppRoutingModule,
    YouTubePlayerModule
  ],
  declarations: [VideoService]
})
export class HomePageModule {}

