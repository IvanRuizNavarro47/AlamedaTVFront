// src/app/public/canal/canal.service.ts

import { Injectable } from '@angular/core';
import { VideoService } from '../inicio/video.service';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';


@Injectable({
  providedIn: 'root'
})
export class CanalService {
  private apiUrl = 'http://127.0.0.1:8000/api/canal';

  constructor(private http: HttpClient, private sanitizer: DomSanitizer) { }

  getCanalContent(idCanal: string): Observable<any> {
    const url = `${this.apiUrl}/${idCanal}`;

    return this.http.get(url).pipe(
      map((canalData: any) => {
        // Sanitizar las URLs de los videos del canal
        canalData.videos = this.sanitizeVideosUrl(canalData.videos);
        
        // Devolver los datos del canal con URLs de videos sanitizadas
        return canalData;
      })
    );
  }

  private sanitizeVideosUrl(videos: any[]): any[] {
    return videos.map(video => {
      // Asegurarse de que 'url_video' existe en el objeto antes de sanitizar
      if (video.url_video) {
        video.url_video = this.sanitizer.bypassSecurityTrustResourceUrl(video.url_video);
      }

      return video;
    });
  }
}