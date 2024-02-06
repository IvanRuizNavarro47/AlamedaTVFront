export class UsuarioDTO {
  // id?: number;
  username?: string;
  password?: string;
  email?: string;
  rol?: string;
  nombre?: string;
  apellidos?: string;
  fechaNacimiento?: string;


  constructor(username:string, password:string, email: string, rol: string, nombre: string, apellidos: string, fechaNacimiento: string){
    this.username=username;
    this.password=password;
    this.email=email;
    this.rol=rol;
    this.nombre=nombre;
    this.apellidos=apellidos;
    this.fechaNacimiento=fechaNacimiento;
  }

}
