
import { AvaliaFornecedoresService } from './../../service/avalia-fornecedores.service';
import { Component, ViewChild } from '@angular/core';
import { ComunicacaoService } from '../../service/comunicacao.service';
import { UtilService } from '../../shared/util.service';
import { Subject, take } from 'rxjs';
import { CommonModule } from '@angular/common';
import { DataTableDirective, DataTablesModule } from 'angular-datatables';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faCheck, faComment, faPen, faTimes, faTrash } from '@fortawesome/free-solid-svg-icons';
import { ModalOptions, BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { EditarComponent } from '../model/editar.component';
import Swal from 'sweetalert2';
import { TooltipModule } from 'ngx-bootstrap/tooltip';

@Component({
  selector: 'app-read',
  standalone: true,
  imports: [CommonModule,DataTablesModule,FontAwesomeModule, TooltipModule],
  templateUrl: './read.component.html',
  styleUrl: './read.component.css',
  providers:[UtilService,AvaliaFornecedoresService,BsModalService]
})
export class ReadComponent {
  getUrlSite: any;
  tableData: any[] = [];
  btnEditarAvaliacao:boolean = false
  btnExcluirAvaliacao:boolean = false
  blokTelaVersion: boolean = true;
  faPen = faPen
  faTrash = faTrash
  faTimes = faTimes
  faCheck = faCheck
  faComment = faComment
  agendaFluxo:any

  BsModalRef: any;

  @ViewChild(DataTableDirective, { static: false }) dtElement: DataTableDirective | undefined;
  dtInstance: DataTables.Api | undefined;
  dtTrigger = new Subject<any>();
  dtOptions: DataTables.Settings = {};
  filial: any;

  constructor(
  private comunicacaoService: ComunicacaoService,
  private avaliaFornecedoresService: AvaliaFornecedoresService,
  private modalService: BsModalService,
  private utilService: UtilService,
  ) { }

  ngOnInit(){
    
    this.dtOptions = this.dataTable_Option;
    this.getUrlSite = this.utilService.pegaVariaveisPassadasPeloSite();
    this.filial = this.getUrlSite.filial
     
          //Bloquear tela - quando estiver desatualizada
    this.comunicacaoService.versionamento.subscribe(v=>{
         this.blokTelaVersion = v
    })

     this.comunicacaoService.serchDadosForm.subscribe(data => {
      if (data) {
        this.listaAvaliacao(data);
      }
    });

        //Componente interno
    //BEGIN GET PEMISSÃO TELAS
    let jsonDadosPermissao = {
      codTela: 257, 
      codUsuario: this.getUrlSite.codusuario,
    };

    this.utilService.getPermissao(jsonDadosPermissao).subscribe(p => {
        
      if (p != null) {
        for (var i = 0; p.length > i; i++) {
          if (p[i].tx_componente == 'btnEditarAvaliacao' && p[i].cs_permissao == 1) {
            this.btnEditarAvaliacao= true
          } else if (p[i].tx_componente == 'btnExcluirAvaliacao' && p[i].cs_permissao == 1) {
            this.btnExcluirAvaliacao = true  
          }
        }
      }
    })  
  }
    
  get isLoading(): boolean{
    return this.utilService.getIsLoading().value
  }
  
  

  listaAvaliacao(jsonDados:any){
    this.avaliaFornecedoresService.ProducaoPlanilhaRead(jsonDados).pipe(take(1)).subscribe((data: any) => {
    this.tableData = data;
     this.rerender();
  });
}

  editarAvalidacao(IDMOV:any,DATA_EMISSAO:any,MOVIMENTO:any,NOTA_FISCAL:any,RAZAO_SOCIAL:any,DATA_AVALIACAO:any,AVALIADOR:any,
                  QUALIFICACAO:any,PRAZO:any,INFORMACOES:any,ATDSATISFATORIO:any,ASPECTOFISICO:any,CONTAOPESSOAL:any,ASSISTENCIA:any,REQUISITOSLEGAIS:any){
      const initialState = {
        IDMOV:IDMOV,
        DATA_EMISSAO:DATA_EMISSAO,
        MOVIMENTO:MOVIMENTO,
        NOTA_FISCAL:NOTA_FISCAL,
        RAZAO_SOCIAL:RAZAO_SOCIAL,
        DATA_AVALIACAO:DATA_AVALIACAO,
        AVALIADOR:AVALIADOR,
        QUALIFICACAO:Number(QUALIFICACAO),
        PRAZO:Number(PRAZO),
        INFORMACOES:Number(INFORMACOES),
        ATDSATISFATORIO:Number(ATDSATISFATORIO),
        ASPECTOFISICO:Number(ASPECTOFISICO),
        CONTAOPESSOAL:Number(CONTAOPESSOAL),
        ASSISTENCIA:Number(ASSISTENCIA),
        REQUISITOSLEGAIS:Number(REQUISITOSLEGAIS)

      }
      
      const config: ModalOptions = { initialState,class: 'modal-xl'}
      this.BsModalRef = 
      this.modalService.show(EditarComponent,config)
  }

  excluirAvaliacao(IDMOV:any){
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
                   let dadosSearch = {
                          idmov: IDMOV
                        }
                  this.avaliaFornecedoresService.AvaliacaoDelete(dadosSearch).pipe(take(1)).subscribe( (data: any) => {
                                Swal.fire(
                                     'Sucesso!!!',
                                     'Operação realizada com sucesso.',
                                     'success'
                                   );
                              
                
                                  // Clicar no botão pesquisar
                        this.agendaFluxo = setTimeout(() => {
                          document.querySelector<any>('#btnSearch').click();
                        }, 1000);
                        })
              }
            });
  }

    //DATA TABLES
  ngAfterViewInit(): void {
    this.dtTrigger.next('');
  }

  ngOnDestroy(): void {
    this.dtTrigger.unsubscribe();
    this.dtTrigger = new Subject<any>(); // Reinicie o Subject
  }
    // Método para atualizar a DataTable
  rerender(): void {
    if (this.dtElement) {
      this.dtElement.dtInstance.then((dtInstance: DataTables.Api) => {
        dtInstance.destroy();
        if (!this.dtTrigger.closed) {
          this.dtTrigger.next('');
        }
      });
    }
  } 
        // Configuração da DataTable
   dataTable_Option = {
      "language": {
        processing: "Procesando...",
        search: "Buscar:",
        "lengthMenu": 'Mostrar <select class="custom-select" style="font-size: 12px; width:72px; height: 32px;">' +
        '<option  value="10">10</option>' +
        '<option value="20">20</option>' +
        '<option backgroud value="30">30</option>' +
        '<option value="40">40</option>' +
        '<option value="50">50</option>' +
        '<option value="-1">Todos</option>' +
        '</select> registros',
      info: "Mostrando desde _START_ a _END_ de _TOTAL_ registros",
      infoEmpty: "Mostrando nenhum registro.",
      infoFiltered: "(filtrado _MAX_ elementos total)",
      infoPostFix: "",
      loadingRecords: "Carregando registros...",
      zeroRecords: "Não foram encontrados registros.",
      emptyTable: "Não há dados disponíveis na tabela",
      paginate: {
        first: "Primero",
        previous: "Anterior",
        next: "Seguinte",
        last: "Último"
      },
      retrieve: true,
      destroy: true,
      aria: {
        sortAscending: ": Activar para ordenar la tabla en orden ascendente",
        sortDescending: ": Activar para ordenar la tabla en orden descendente"
      },
     
    },
    dom: '<lf<Bt>ip>',
    buttons: [
      {
        extend: 'copy',
        text: 'Copiar',
        className: 'btn btn-default bg-light ml-3'
      },
      {
        extend: 'excel',
        text: 'Excel',
        className: 'btn btn-default bg-light'
      },
    ],
    "order": [[ 0, 'asc' ],[2,'desc'],[3,'desc']]


  }
}
