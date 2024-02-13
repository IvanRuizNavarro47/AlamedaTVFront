import { Component } from '@angular/core';

@Component({
  selector: 'app-video',
  templateUrl: 'video.component.html',
  styleUrls: ['video.component.scss'],
})
export class VideoService {

  constructor() {}
  

}
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

class Usuario {
    constructor(
        public id: number,
        public nombre: string
    ) {}
}

class Video {
    constructor(
        public id: number,
        public titulo: string
    ) {}
}

class ComentarioDTO {
    constructor(
        public id: number | null,
        public contenido: string | null,
        public fecha_publicacion: Date | null,
        public video: Video | null,
        public usuario: Usuario | null
    ) {}
}

class ComentarioService {
    private authUrl = 'URL_DEL_BACKEND';
    private comentarioCreateEndpoint = 'ENDPOINT_PARA_CREAR_COMENTARIO';

    constructor(private http: HttpClient) {}

    crearComentario(contenido: string, idVideo: number, idUsuario: number): Observable<any> {
        const comentarioDTO = new ComentarioDTO(
            null, // El ID será generado por el servidor
            contenido,
            new Date(), // Fecha actual
            new Video(idVideo, ''), // Video asociado (deberías obtener más detalles del video)
            new Usuario(idUsuario, '') // Usuario que realiza el comentario (deberías obtener más detalles del usuario)
        );

        console.log(comentarioDTO); // Para depuración

        return this.http.post(`${this.authUrl}/${this.comentarioCreateEndpoint}`, comentarioDTO);
    }
}
