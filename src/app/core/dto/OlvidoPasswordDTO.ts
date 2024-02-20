import {UsuarioDTO} from "./UsuarioDTO";


export class OlvidoPasswordDTO {
  username?: string;
  email?: string;
  fechaNacimiento?: string;

  constructor(username:string, email:string, fechaNacimiento: string){
    this.username=username;
    this.email=email;
    this.fechaNacimiento=fechaNacimiento;
  }


}
