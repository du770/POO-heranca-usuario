export class Usuario {
  nome: string;
  email: string;
  senha: string = '123';

  constructor(nome: string, email: string) {
    this.nome = nome;
    this.email = email;
  }

  autenticar(senha: string): boolean {
    return this.senha === senha;
  }
}