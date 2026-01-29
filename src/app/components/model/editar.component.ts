/*import { Component } from '@angular/core';

@Component({
  selector: 'app-model',
  standalone: true,
  imports: [],
  templateUrl: './editar.component.html',
  styleUrl: './editar.component.css'
})
export class ModelComponent {

}*/
import { ComunicacaoService } from '../../service/comunicacao.service';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faMinus, faPlus, faRedo, faSearch, faTimes } from '@fortawesome/free-solid-svg-icons';
import { NgSelectModule } from '@ng-select/ng-select';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { UtilService } from '../../shared/util.service';
import { CollapseModule } from 'ngx-bootstrap/collapse';
import { provideNgxMask } from 'ngx-mask';
import Swal from 'sweetalert2';
import { AvaliaFornecedoresService } from '../../service/avalia-fornecedores.service';
import { take } from 'rxjs';

@Component({
  selector: 'app-editar',
  standalone: true,
  imports: [FontAwesomeModule,NgSelectModule,CommonModule,FormsModule,ReactiveFormsModule,CollapseModule],
  templateUrl: './editar.component.html',
  styleUrl: './editar.component.css',
  providers:[provideNgxMask(),UtilService]
})
export class EditarComponent {
  formupdateAvaliacao!:FormGroup;
   // Fortawesome icons
  faRedo = faRedo;
  faMinus = faMinus;
  faSearch = faSearch;
  faPlus = faPlus;
  faTimes = faTimes;
  isCollapsed: boolean = false;
  isCollapsedRead: boolean = false;
  
  IDMOV:any
  DATA_EMISSAO:any
  MOVIMENTO:any
  NOTA_FISCAL:any
  RAZAO_SOCIAL:any
  filial: any
  AVALIADOR: any
  DATA_AVALIACAO:any

opcoesAvaliacao = [

  {
    codigo: 1,
    descricao: '1 - Provedor não atende, com referência ao item avaliado - INSUFICIENTE'
  },
  {
    codigo: 2,
    descricao: '2 - Provedor n/ atende na maioria das vezes, c/ref. ao item avaliado - REGULAR'
  },
  {
    codigo: 3,
    descricao: '3 - Provedor atende parcialmente, com referência ao item avaliado - BOM'
  },
  {
    codigo: 4,
    descricao: '4 - Provedor atende quase sempre, com ref. ao item avaliado - MUITO BOM'
  },
  {
    codigo: 5,
    descricao: '5 - Provedor atende, com referência ao item avaliado - EXCELENTE'
  }
];

  nomeAvaliador: any;
  dataAvaliacao: any;
  qualificacao: any;
  prazo: any;
  informacoes: any;
  atendimento: any;
  aspecto: any;
  contrato: any;
  existencia: any;
  requisitos: any;
  QUALIFICACAO:any
  INFORMACOES:any
  PRAZO:any
  ATDSATISFATORIO:any
  ASPECTOFISICO:any
  CONTAOPESSOAL:any
  ASSISTENCIA:any
  REQUISITOSLEGAIS:any
  
  agendaFluxo:any

constructor(
    private formBuilder: FormBuilder,
    private bsModalRef: BsModalRef,
    private omunicacaoService:ComunicacaoService,
    private avaliaFornecedoresService:AvaliaFornecedoresService,
    private utilService: UtilService,
    // private formBuilder: FormBuilder,
  ) {}
  
  ngOnInit():void{
    

    this.formupdateAvaliacao = this.formBuilder.group({
      idmov: this.IDMOV,
      nomeAvaliador:this.AVALIADOR,
      dataAvaliacao: [(this.formatarDataParaInput(this.DATA_AVALIACAO) ? this.formatarDataParaInput(this.DATA_AVALIACAO):this.formatarDataParaInput(this.DATA_EMISSAO))],
      qualificacao: [this.QUALIFICACAO],
      prazo: [this.PRAZO],
      informacoes: [this.INFORMACOES],
      atendimento: [this.ATDSATISFATORIO],
      aspecto: [this.ASPECTOFISICO],
      contrato: [this.CONTAOPESSOAL],
      existencia: [this.ASSISTENCIA],
      requisitos: [this.REQUISITOSLEGAIS]
    })

    
    // this.formupdateAvaliacao = this.formBuilder.group({
    //   idmov: this.IDMOV,
    //   nomeAvaliador: this.nomeAvaliador,
    //   dataAvaliacao: this.dataAvaliacao,
    //   qualificacao: this.qualificacao,
    //   prazo: this.prazo,
    //   informacoes: this.informacoes,
    //   atendimento: this.atendimento,
    //   aspecto: this.aspecto,
    //   contrato: this.contrato,
    //   existencia: this.existencia,
    //   requisitos: this.requisitos
    // })
  }

  private formatarDataParaInput(data: any): string | null {
  if (!data) return null;

  // formato brasileiro dd/MM/yyyy
  if (typeof data === 'string' && data.includes('/')) {
    const [dia, mes, ano] = data.split('/');
    return `${ano}-${mes.padStart(2, '0')}-${dia.padStart(2, '0')}`;
  }

  // fallback para ISO ou Date válido
  const d = new Date(data);
  if (isNaN(d.getTime())) return null;

  return d.toISOString().substring(0, 10);
}


  salvar(){
    if(!this.formupdateAvaliacao.value.dataAvaliacao){
        Swal.fire('Ops, Algo deu errado!!!', 'O campo "Data Avaliação Indice Atendimento" deve ter uma data válida.', 'error');
    }
    else if (!this.formupdateAvaliacao.value.nomeAvaliador || this.formupdateAvaliacao.value.nomeAvaliador.length < 3) {
        Swal.fire('Ops, Algo deu errado!!!', 'O campo "Nome do Avaliador" deve ter pelo menos 3 caracteres.', 'error');
    }else if(!this.formupdateAvaliacao.value.qualificacao){
        Swal.fire('Ops, Algo deu errado!!!', 'O campo "Qualificação Fornec/Serv. Prest. Dentro Esp" deve ter um item selecionado.', 'error');
    }else if(!this.formupdateAvaliacao.value.prazo){
        Swal.fire('Ops, Algo deu errado!!!', 'O campo "Prazo Combinado Atendido (Entrega)" deve ter um item selecionado.', 'error');
    }else if(!this.formupdateAvaliacao.value.informacoes){
        Swal.fire('Ops, Algo deu errado!!!', 'O campo "Informações Espec. N.F Conf. Ord. Compra" deve ter um item selecionado.', 'error');
    }else if(!this.formupdateAvaliacao.value.atendimento){
        Swal.fire('Ops, Algo deu errado!!!', 'O campo "Atendimento Satisfatório" deve ter um item selecionado.', 'error');
    }else if(!this.formupdateAvaliacao.value.aspecto){
        Swal.fire('Ops, Algo deu errado!!!', 'O campo "Aspecto Físico Merc./Embal. Após Entrega" deve ter um item selecionado.', 'error');
    }else if(!this.formupdateAvaliacao.value.contrato){
        Swal.fire('Ops, Algo deu errado!!!', 'O campo "Contato Pessoal / Pessoal / Site" deve ter um item selecionado.', 'error');
    }else if(!this.formupdateAvaliacao.value.existencia){
        Swal.fire('Ops, Algo deu errado!!!', 'O campo "Existência Assistência Técnica / Treinam" deve ter um item selecionado.', 'error');
    }else if(!this.formupdateAvaliacao.value.requisitos){
        Swal.fire('Ops, Algo deu errado!!!', 'O campo "Requisitos Legais" deve ter um item selecionado.', 'error');
    }else {
      Swal.fire({
        title: 'Confirma esta operação?',
        text: 'Registro será atualizado.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Sim',
        cancelButtonText: 'Cancelar',
      }).then((result) => {
        if (result.isConfirmed) {
          this.salvarAvaliacao();
          
        }
      });
    }

  }
   
    salvarAvaliacao(){
       let dadosSearch = {
          idmov			: this.formupdateAvaliacao.value.idmov,
          dataavaliacao : this.formupdateAvaliacao.value.dataAvaliacao,
          avaliador		: this.formupdateAvaliacao.value.nomeAvaliador,
          itemavaliacao1: this.formupdateAvaliacao.value.qualificacao,
          itemavaliacao2: this.formupdateAvaliacao.value.prazo,
          itemavaliacao3: this.formupdateAvaliacao.value.informacoes,
          itemavaliacao4: this.formupdateAvaliacao.value.atendimento,
          itemavaliacao5: this.formupdateAvaliacao.value.aspecto,
          itemavaliacao6: this.formupdateAvaliacao.value.contrato,
          itemavaliacao7: this.formupdateAvaliacao.value.existencia,
          itemavaliacao8: this.formupdateAvaliacao.value.requisitos,
        }
      
        this.avaliaFornecedoresService.AvaliacaoInsert(dadosSearch).pipe(take(1)).subscribe( (data: any) => {
                Swal.fire(
                     'Sucesso!!!',
                     'Operação realizada com sucesso.',
                     'success'
                   );
                this.closeModal()    

                  // Clicar no botão pesquisar
        this.agendaFluxo = setTimeout(() => {
          document.querySelector<any>('#btnSearch').click();
        }, 1000);
        })
    }
   closeModal() {
    this.bsModalRef.hide(); 
  }
}



