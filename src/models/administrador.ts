import { Usuario } from './usuario';

export class Administrador extends Usuario {
  codigoSeguranca: string = 'abc';

  alterarCodigoDeSeguranca(novoCodigo: string) {
    this.codigoSeguranca = novoCodigo;
  }
}