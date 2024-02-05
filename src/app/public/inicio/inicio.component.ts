import { Component, OnInit } from '@angular/core';
import { EtiquetaService } from './etiqueta.service';
import { VideoService } from './video.service';
import { map } from 'rxjs';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.scss'],
})
export class InicioComponent  implements OnInit {
  etiquetas: any[] = [];
  videos: any[] = [];
  constructor(
    private etiquetaService: EtiquetaService,
    private videoService: VideoService
    ) { }

  ngOnInit() {
    this.etiquetaService.getData().subscribe((response) => {
      this.etiquetas = response;
    })

    this.videoService.getData().subscribe((response) => {
      this.videos = response;
    })
  }
}
