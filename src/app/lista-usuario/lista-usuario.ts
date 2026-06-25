import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ListaService } from '../services/lista.service';
import { ObraService } from '../services/obra.service';

@Component({
  selector: 'app-lista-usuario',
  standalone: true,
  imports: [],
  templateUrl: './lista-usuario.html',
  styleUrl: './lista-usuario.css',
})
export class ListaUsuario implements OnInit {

  id!: number;

  lista: any = {
    id: 0,
    nome: '',
    capa: '',
    descricao: '',
    obras: []
  };

  mostrarModalAdicionar = false;

  obrasDisponiveis: any[] = [];

  obrasDaLista: any[] = [];

  constructor(
    private activatedRoute: ActivatedRoute,
    private listaService: ListaService,
    private obraService: ObraService,
    private router: Router
  ) {}

  ngOnInit(): void {

    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    this.id = Number(
      this.activatedRoute.snapshot.paramMap.get('id')
    );

    const listaEncontrada =
      this.listaService.buscarPorId(this.id);

    if (listaEncontrada) {
      this.lista = listaEncontrada;

      this.carregarObrasDaLista();
    }

  }

  carregarObrasDaLista() {

    this.obrasDaLista =
      this.lista.obras
        .map((id: number) =>
          this.obraService.buscarPorId(id)
        )
        .filter(Boolean);

    this.obrasDaLista.sort(
      (a, b) =>
        a.nome.localeCompare(b.nome)
    );

  }

  abrirModalAdicionar() {

    this.obrasDisponiveis =
      this.obraService.listar();

    this.mostrarModalAdicionar = true;

  }

  fecharModalAdicionar() {

    this.mostrarModalAdicionar = false;

  }

  adicionarObraNaLista(obra: any) {

    if (
      this.lista.obras.includes(obra.id)
    ) {
      return;
    }

    this.lista.obras.push(
      obra.id
    );

    this.listaService.atualizar(
      this.lista
    );

    this.carregarObrasDaLista();

    this.fecharModalAdicionar();

  }

  abrirObra(id: number) {

    this.router.navigate([
      '/item',
      id
    ]);

  }

  obraCompleta(obra: any): boolean {

    if (!obra.volumes?.length) {
      return false;
    }

    const possuidos =
      obra.volumes.filter(
        (v: any) => v.possui
      ).length;

    return possuidos === obra.volumes.length;
  }

  removerDaLista(idObra: number) {

    if (
      !confirm(
        'Remover esta obra da lista?'
      )
    ) {
      return;
    }

    this.lista.obras =
      this.lista.obras.filter(
        (id: number) => id !== idObra
      );

    this.listaService.atualizar(
      this.lista
    );

    this.carregarObrasDaLista();
  }

  // Percentual

  getPercentualObra(obra: any): number {

    if (!obra.volumes?.length) {
      return 0;
    }

    const possuidos =
      obra.volumes.filter(
        (v: any) => v.possui
      ).length;

    return (
      possuidos /
      obra.volumes.length
    ) * 100;
  }
}