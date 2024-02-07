import {UsuarioDTO} from "./UsuarioDTO";


export class CanalDTO {
  id?: number;
  descripcion?: string;
  url_imagen?: string;
  usuario?: UsuarioDTO;

  constructor(descripcion:string, url_imagen:string, usuario: UsuarioDTO){
    this.descripcion=descripcion;
    this.url_imagen=url_imagen;
    this.usuario=usuario;
  }


}
