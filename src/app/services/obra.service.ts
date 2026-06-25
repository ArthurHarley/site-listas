import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ObraService {

  private readonly CHAVE = 'obras';

  obras: any[] = [];

  constructor() {
    this.carregar();
  }

  adicionar(obra: any) {

    this.obras.push(obra);

    this.salvar();
  }

  listar() {
    return this.obras;
  }

  buscarPorId(id: number) {

    return this.obras.find(
      obra => obra.id === id
    );
  }

  excluir(id: number) {

    this.obras = this.obras.filter(
      obra => obra.id !== id
    );

    this.salvar();
  }

  atualizar(obraAtualizada: any) {

    const index = this.obras.findIndex(
      obra => obra.id === obraAtualizada.id
    );

    if (index !== -1) {

      this.obras[index] = obraAtualizada;

      this.salvar();
    }
  }

  salvar() {

    if (typeof window === 'undefined') {
      return;
    }

    localStorage.setItem(
      'obras',
      JSON.stringify(this.obras)
    );
  }

  carregar() {

    if (typeof window === 'undefined') {
      return;
    }

    const dados = localStorage.getItem('obras');

    if (dados) {
      this.obras = JSON.parse(dados);
    }
  }

}