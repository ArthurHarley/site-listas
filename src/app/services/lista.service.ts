import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ListaService {

  private readonly CHAVE = 'listas';

  listas: any[] = [];

  constructor() {
    this.carregar();
  }

  adicionar(lista: any) {

    this.listas.push(lista);

    this.salvar();
  }

  listar() {
    return this.listas;
  }

  buscarPorId(id: number) {

    return this.listas.find(
      lista => lista.id === id
    );
  }

  excluir(id: number) {

    this.listas = this.listas.filter(
      lista => lista.id !== id
    );

    this.salvar();
  }

  atualizar(listaAtualizada: any) {

    const index = this.listas.findIndex(
      lista => lista.id === listaAtualizada.id
    );

    if (index !== -1) {

      this.listas[index] = listaAtualizada;

      this.salvar();
    }
  }

  salvar() {

    if (typeof window === 'undefined') {
      return;
    }

    localStorage.setItem(
      this.CHAVE,
      JSON.stringify(this.listas)
    );
  }

  carregar() {

    if (typeof window === 'undefined') {
      return;
    }

    const dados = localStorage.getItem(
      this.CHAVE
    );

    if (dados) {
      this.listas = JSON.parse(dados);
    }
  }

}