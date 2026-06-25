import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ObraService } from '../services/obra.service';
import { ListaService } from '../services/lista.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  constructor(
    private router: Router,
    private obraService: ObraService,
    private listaService: ListaService
  ) {

    this.obras = this.obraService.listar();

    this.listas = this.listaService.listar();

  }

  mostrarModalObra = false;
  mostrarModalLista = false;

  editandoObra = false;
  editandoLista = false;

  idObraEditando: number | null = null;
  idListaEditando: number | null = null;

  imagemPadrao = 'assets/default-cover.png';

  obras: any[] = [];
  listas: any[] = [];

  novaObra = {
    nome: '',
    capa: '',
    status: 'Em produção',
    tipo: 'Mangá'
  };

  novaLista = {
    nome: '',
    capa: '',
    descricao: ''
  };

  abrirModalObra() {
    this.mostrarModalObra = true;
  }

  fecharModalObra() {
    this.mostrarModalObra = false;
    
    this.editandoObra = false;
    this.idObraEditando = null;

    this.novaObra = {
      nome: '',
      capa: '',
      status: 'Em produção',
      tipo: 'Mangá'
    };
  }

  abrirModalLista() {
    this.mostrarModalLista = true;
  }

  fecharModalLista() {

    this.mostrarModalLista = false;

    this.editandoLista = false;
    this.idListaEditando = null;

    this.novaLista = {
      nome: '',
      capa: '',
      descricao: ''
    };
  }

  // Criar

  criarObra() {

    if (!this.novaObra.nome.trim()) {
      alert('Digite o nome da obra.');
      return;
    }

    if (this.editandoObra) {

      const obra = this.obras.find(
        o => o.id === this.idObraEditando
      );

      if (obra) {

        obra.nome = this.novaObra.nome;
        obra.capa = this.novaObra.capa || this.imagemPadrao;
        obra.status = this.novaObra.status;
        obra.tipo = this.novaObra.tipo;

        this.obraService.atualizar(obra);

      }

    } else {

      const obra = {
        id: Date.now(),
        nome: this.novaObra.nome,
        capa: this.novaObra.capa || this.imagemPadrao,
        status: this.novaObra.status,
        tipo: this.novaObra.tipo,

        volumes: [],
        volumesEspeciais: []
      };

      this.obraService.adicionar(obra);

      this.obras = this.obraService.listar();

    }

    this.editandoObra = false;
    this.idObraEditando = null;

    this.novaObra = {
      nome: '',
      capa: '',
      status: 'Em produção',
      tipo: 'Mangá'
    };

    this.fecharModalObra();
  }

  criarLista() {

    if (!this.novaLista.nome.trim()) {
      alert('Digite o nome da lista.');
      return;
    }

    if (this.editandoLista) {

      const lista = this.listas.find(
        l => l.id === this.idListaEditando
      );

      if (lista) {

        lista.nome = this.novaLista.nome;
        lista.capa = this.novaLista.capa || this.imagemPadrao;
        lista.descricao = this.novaLista.descricao;

        this.listaService.atualizar(lista);

      }

    } else {

      const lista = {
        id: Date.now(),
        nome: this.novaLista.nome,
        capa: this.novaLista.capa || this.imagemPadrao,
        descricao: this.novaLista.descricao,

        obras: []
      };

      this.listaService.adicionar(lista);

      this.listas = this.listaService.listar();

    }

    this.editandoLista = false;
    this.idListaEditando = null;

    this.novaLista = {
      nome: '',
      capa: '',
      descricao: ''
    };

    this.fecharModalLista();
  }

  // Selecionar

  selecionarCapaObra(event: any) {

    const arquivo = event.target.files[0];

    if (!arquivo) return;

    const reader = new FileReader();

    reader.onload = () => {
      this.novaObra.capa = reader.result as string;
    };

    reader.readAsDataURL(arquivo);
  }

  selecionarCapaLista(event: any) {

    const arquivo = event.target.files[0];

    if (!arquivo) return;

    const reader = new FileReader();

    reader.onload = () => {
      this.novaLista.capa = reader.result as string;
    };

    reader.readAsDataURL(arquivo);
  }

  // Excluir
  
  excluirObra(id: number) {

    if (!confirm('Excluir esta obra?')) {
      return;
    }

    this.obraService.excluir(id);

    this.obras = this.obraService.listar();
  }

  excluirLista(id: number) {

    if (!confirm('Excluir esta lista?')) {
      return;
    }

    this.listaService.excluir(id);
    this.listas = this.listaService.listar();
  }

  // Editar

  editarObra(obra: any) {

    this.editandoObra = true;

    this.idObraEditando = obra.id;

    this.novaObra = {
      nome: obra.nome,
      capa: obra.capa,
      status: obra.status,
      tipo: obra.tipo
    };

    this.abrirModalObra();
  }

  editarLista(lista: any) {

    this.editandoLista = true;

    this.idListaEditando = lista.id;

    this.novaLista = {
      nome: lista.nome,
      capa: lista.capa,
      descricao: lista.descricao
    };

    this.abrirModalLista();
  }

  abrirObra(id: number) {

    this.router.navigate([
      '/item',
      id
    ]);

  }

  abrirLista(id: number) {

    this.router.navigate([
      '/listaUsuario',
      id
    ]);

  }
}