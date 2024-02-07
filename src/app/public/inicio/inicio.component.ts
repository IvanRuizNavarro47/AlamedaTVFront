import { Component, OnInit } from '@angular/core';
import { EtiquetaService } from './etiqueta.service';
import { VideoService } from './video.service';
import { map } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.scss'],
})
export class InicioComponent  implements OnInit {
  etiquetas: any[] = [];
  videos: any[] = [];
  constructor(
    private router: Router,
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

  getVideosInRows(): Iterable<any[]> {
    const videosInRows = [];
    const videosCopy = [...this.videos];

    while (videosCopy.length > 0) {
      videosInRows.push(videosCopy.splice(0, 4));
    }
    return videosInRows;
  }
}
