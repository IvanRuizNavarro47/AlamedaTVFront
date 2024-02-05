// src/app/public/inicio/video.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class VideoService {
  private apiUrl = 'http://127.0.0.1:8001/api/video';

  constructor(private http: HttpClient, private sanitizer: DomSanitizer) { }

  getData(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map(videos => this.sanitizeVideoData(videos))
    );
  }

  private sanitizeVideoData(videos: any[]): any[] {
    return videos.map(video => {
      // Asegurarse de que 'url' y 'idCanal.urlImagen' existen en el objeto antes de sanitizar
      if (video.url) {
        video.url = this.sanitizer.bypassSecurityTrustResourceUrl(video.url);
      }

      if (video.idCanal && video.idCanal.urlImagen) {
        video.idCanal.urlImagen = this.sanitizer.bypassSecurityTrustResourceUrl(video.idCanal.urlImagen);
      }

      return video;
    });
  }
}