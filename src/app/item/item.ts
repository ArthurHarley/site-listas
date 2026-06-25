import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ObraService } from '../services/obra.service';

@Component({
  selector: 'app-item',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './item.html',
  styleUrl: './item.css',
})
export class Item implements OnInit {

  id!: number;

  obra: any = {
    id: 0,
    nome: '',
    capa: '',
    status: '',
    tipo: '',
    volumes: [],
    volumesEspeciais: []
  };

  mostrarModalVolume = false;
  mostrarModalEspecial = false;

  novoVolume = {
    capa: '',
    numero: null as number | null
  };

  novoEspecial = {
    capa: '',
    numero: null as number | null,
    nomeEspecial: ''
  };

  constructor(
    private activatedRoute: ActivatedRoute,
    private obraService: ObraService
  ) {}

  ngOnInit(): void {

    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    this.id = Number(
      this.activatedRoute.snapshot.paramMap.get('id')
    );

    const obraEncontrada =
      this.obraService.buscarPorId(this.id);

    if (obraEncontrada) {

      if (!obraEncontrada.volumes) {
        obraEncontrada.volumes = [];
      }

      if (!obraEncontrada.volumesEspeciais) {
        obraEncontrada.volumesEspeciais = [];
      }

      this.obra = obraEncontrada;
    }

    this.obra.volumes.forEach((volume: any) => {

      if (volume.possui === undefined) {
        volume.possui = false;
      }

    });

    this.obra.volumesEspeciais.forEach((volume: any) => {

      if (volume.possui === undefined) {
        volume.possui = false;
      }

    });

    this.obraService.atualizar(this.obra);
    
  }

  abrirModalVolume() {
    this.mostrarModalVolume = true;
  }

  fecharModalVolume() {
    this.mostrarModalVolume = false;

    this.editandoVolume = false;
    this.indiceVolumeEditando = null;

    this.novoVolume = {
      capa: '',
      numero: null
    };
  }

  abrirModalEspecial() {
    this.mostrarModalEspecial = true;
  }

  fecharModalEspecial() {
    this.mostrarModalEspecial = false;

    this.editandoEspecial = false;
    this.indiceEspecialEditando = null;

    this.novoEspecial = {
      capa: '',
      numero: null,
      nomeEspecial: ''
    };
  }

  editandoVolume = false;
  editandoEspecial = false;

  indiceVolumeEditando: number | null = null;
  indiceEspecialEditando: number | null = null;

  // Selecionar

  selecionarCapaVolume(event: any) {

    const arquivo = event.target.files[0];

    if (!arquivo) return;

    const reader = new FileReader();

    reader.onload = () => {
      this.novoVolume.capa = reader.result as string;
    };

    reader.readAsDataURL(arquivo);
  }

  selecionarCapaEspecial(event: any) {

    const arquivo = event.target.files[0];

    if (!arquivo) return;

    const reader = new FileReader();

    reader.onload = () => {
      this.novoEspecial.capa = reader.result as string;
    };

    reader.readAsDataURL(arquivo);
  }

  // Criar

  criarVolume() {

    if (
      !this.novoVolume.capa ||
      this.novoVolume.numero === null
    ) {
      alert('Preencha todos os campos.');
      return;
    }

    if (this.editandoVolume) {

      this.obra.volumes[this.indiceVolumeEditando!] = {
        ...this.obra.volumes[this.indiceVolumeEditando!],
        capa: this.novoVolume.capa,
        numero: this.novoVolume.numero
      };

    } else {

      this.obra.volumes.push({
        capa: this.novoVolume.capa,
        numero: this.novoVolume.numero,
        possui: false
      });

    }

    this.obra.volumes.sort(
      (a: any, b: any) => a.numero - b.numero
    );

    this.obraService.atualizar(this.obra);

    this.editandoVolume = false;
    this.indiceVolumeEditando = null;

    this.fecharModalVolume();
  }

  criarEspecial() {

    if (
      !this.novoEspecial.capa ||
      this.novoEspecial.numero === null ||
      !this.novoEspecial.nomeEspecial.trim()
    ) {
      alert('Preencha todos os campos.');
      return;
    }

    if (this.editandoEspecial) {

      const especialAtual =
        this.obra.volumesEspeciais[
          this.indiceEspecialEditando!
        ];

      this.obra.volumesEspeciais[
        this.indiceEspecialEditando!
      ] = {
        capa: this.novoEspecial.capa,
        numero: this.novoEspecial.numero,
        nomeEspecial: this.novoEspecial.nomeEspecial,
        criadoEm: especialAtual.criadoEm,
        possui: especialAtual.possui
      };

    } else {

      this.obra.volumesEspeciais.push({
        capa: this.novoEspecial.capa,
        numero: this.novoEspecial.numero,
        nomeEspecial: this.novoEspecial.nomeEspecial,
        criadoEm: Date.now(),
        possui: false
      });

    }

    this.obra.volumesEspeciais.sort((a: any, b: any) => {

      if (a.numero !== b.numero) {
        return a.numero - b.numero;
      }

      return a.criadoEm - b.criadoEm;
    });

    this.obraService.atualizar(this.obra);

    this.editandoEspecial = false;
    this.indiceEspecialEditando = null;

    this.fecharModalEspecial();
  }

  // Editar

  editarVolume(volume: any, indice: number) {

    this.editandoVolume = true;

    this.indiceVolumeEditando = indice;

    this.novoVolume = {
      capa: volume.capa,
      numero: volume.numero
    };

    this.mostrarModalVolume = true;
  }

  editarEspecial(volume: any, indice: number) {

    this.editandoEspecial = true;

    this.indiceEspecialEditando = indice;

    this.novoEspecial = {
      capa: volume.capa,
      numero: volume.numero,
      nomeEspecial: volume.nomeEspecial
    };

    this.mostrarModalEspecial = true;
  }

  // Possui

  togglePossui(volume: any) {

    volume.possui = !volume.possui;

    this.obraService.atualizar(this.obra);
  }

  // Excluir

  excluirVolume(indice: number) {

    if (!confirm('Excluir este volume?')) {
      return;
    }

    this.obra.volumes.splice(indice, 1);

    this.obraService.atualizar(this.obra);
  }

  excluirEspecial(indice: number) {

    if (!confirm('Excluir este volume especial?')) {
      return;
    }

    this.obra.volumesEspeciais.splice(indice, 1);

    this.obraService.atualizar(this.obra);
  }

  // Possuidos

  getQuantidadePossuidos(): number {

    return this.obra.volumes.filter(
      (v: any) => v.possui
    ).length;
  }

  getPercentualColecao(): number {

    if (this.obra.volumes.length === 0) {
      return 0;
    }

    return (
      this.getQuantidadePossuidos()
      /
      this.obra.volumes.length
    ) * 100;
  }

  alternarPossuiEspecial(indice: number) {

    this.obra.volumesEspeciais[indice].possui =
      !this.obra.volumesEspeciais[indice].possui;

    this.obraService.atualizar(this.obra);
  }

}