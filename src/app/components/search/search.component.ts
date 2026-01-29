
import { ComunicacaoService } from './../../service/comunicacao.service';
import { AvaliaFornecedoresService } from './../../service/avalia-fornecedores.service';
import { UtilService } from './../../shared/util.service';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NgSelectModule } from '@ng-select/ng-select';
import { faExclamationCircle, faMinus, faPlus, faRedo, faSearch, faPrint, faFileExport } from '@fortawesome/free-solid-svg-icons';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { CollapseModule } from 'ngx-bootstrap/collapse';
import { NgToggleModule } from 'ng-toggle-button';
import { provideAnimations } from '@angular/platform-browser/animations';
import Swal from 'sweetalert2';
import moment from 'moment';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';
import { ReadComponent } from "../read/read.component";
import { take } from 'rxjs/operators';


@Component({
  selector: 'app-search',
  standalone: true,  
  imports: [CommonModule, NgSelectModule, FontAwesomeModule, CollapseModule, NgToggleModule, FormsModule, ReactiveFormsModule, NgxMaskDirective, ReadComponent],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css',
  providers: [provideAnimations(), provideNgxMask(),UtilService]
})
export class SearchComponent {

 
  //FONTAWESOME
  isCollapsed: boolean = false
  exibirTela = this.isCollapsed
  faMinus = faMinus
  faRedo = faRedo
  faSearch = faSearch;
  faplus = faPlus
  faPrint = faPrint;
  faexport = faFileExport;

  dados: string[] | any;

  btnTipoPesquisa: boolean = true

  // FORMULARIO
  formAvaliacao!:FormGroup
  FILIALLIST: any[] = [];
  getUrlSite: any
  dataInicial:any
  dataFinal:any
  movimento:any
  notaFiscal:any
  blokTelaVersion: boolean = true
  representantes: any;
  faExclamationCircle = faExclamationCircle;
  filial: any;


  cliRazaoSocial: string = '';
  
  SERIEList: any[] = [];
  codigoUsuario: any;
  dtInicio: any;
  datFim: any;
  CodNotaFiscal: any;
  CodVGPlanilha: any;
  CodSerie: any;

  nomeBuscaCliente: any;  
  codS: any;
  dtFim: any;
  codCliente: any;
  nomeCliente: any;
  clientes: any;
  valor: any;
  baseSelect: any;
  tipo: any;
  notas:boolean = false
 
  Responsavel = [
    { id: 'PORTARIA', descricao: 'PORTARIA'},
    { id: 'CONFERENCIA', descricao: 'CONFERENCIA'},
  ];
  
  Tipo = [
    { id: '0', descricao: 'Todos' },
    { id: '1', descricao: 'Devolvida' },
    { id: '2', descricao: 'Não Quitada' },
    { id: '3', descricao: 'Quitação' },
    { id: '4', descricao: 'Simples Remessa' },
  ];
  
  constructor(
    private formBuilder:FormBuilder,
    private utilService:UtilService,
    private avaliaFornecedoresService:AvaliaFornecedoresService,
    private comunicacaoService:ComunicacaoService
  ){}

   ngOnInit() {
    
    //Bloquear tela - quando estiver desatualizada
    this.comunicacaoService.versionamento.subscribe(v=>{
      this.blokTelaVersion = v
    })

    this.dataInicial = moment().format('YYYY-MM-DD');
    this.dataFinal = moment().format('YYYY-MM-DD');

    this.getUrlSite = this.utilService.pegaVariaveisPassadasPeloSite();

    this.utilService.getFiliais().subscribe(f => {
      this.FILIALLIST = f;
      
      if (this.FILIALLIST && this.FILIALLIST.length > 0) {
        this.formAvaliacao.get('filial')?.setValue(this.FILIALLIST[1].filial);
     }


    });

     //OBTER COD SERIE
    this.utilService.getSerieNf().pipe(take(1)).subscribe((s) => {
        
        this.SERIEList = s;

      if (this.SERIEList && this.SERIEList.length > 0) {
        this.formAvaliacao.get('CodSerie')?.setValue(this.SERIEList[0].CodSerie);
     }        
        
      });

      // Inicializar Formulário
    const filialDefault = this.getUrlSite.filialUser;
    

   

    this.formAvaliacao = this.formBuilder.group({
      filial: [this.getUrlSite.filialUser, Validators.required],
      CodNotaFiscal: this.CodNotaFiscal,
      CodSerie: this.CodSerie,
      CodVGPlanilha: this.CodVGPlanilha,      
      dataInicial: this.dataInicial,
      dataFinal: this.dataFinal
    });
  }
  


  somenteNumeros(event: Event) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/\D/g, '').slice(0, 6);
    this.formAvaliacao.get('CodNotaFiscal')?.setValue(input.value, { emitEvent: false });
  }

  onTipoChange(event: any) {}

  getRelatorio() {
    
    this.pesquisarRelGrad()

  }

  pesquisarRelGrad() {
      this.onClickTipoPesquisa(2)
      
      if (this.formAvaliacao?.value.representante == true){
        this.formAvaliacao.value.representante = 1
      }else{
        this.formAvaliacao.value.representante = 0
      } 
     
      if (this.formAvaliacao?.value.notas == true){
        this.formAvaliacao.value.notas = 1
      }else{
        this.formAvaliacao.value.notas = 0
      } 
    }

  onChangerCheck() {
   let arraySelecionados = {
      representante : this.formAvaliacao?.value.representante,
      notas : this.formAvaliacao?.value.notas,
      }
  }

  onClickTipoPesquisa(origem: number){
  if(origem == 2){
    this.formAvaliacao.value.btnTipoPesquisa = origem
    this.btnTipoPesquisa = false
  }else{
    this.formAvaliacao.value.btnTipoPesquisa = 1
    this.btnTipoPesquisa = true
  }
}

   onBlurCliente() {
    if (this.formAvaliacao.value.codCliente != null) {
      let arraDadosCliente = {
        codcliente: this.formAvaliacao.value.codCliente,
        codFilial: this.formAvaliacao.value.codFilial,
      }      
    }    
  };

   onResponsavelChange($event: any) {
    // Adicione aqui a lógica que você deseja executar quando o responsável é alterado
    
  } 
    
    pesquisar(){
     if (this.formAvaliacao.value.filial <= 0) {
      Swal.fire('Ops, Algo deu errado!!!', 'O campo "Filial" é obrigatório.', 'error');
      return;
     }else if (!this.formAvaliacao.value.CodSerie) {
      Swal.fire('Ops, Algo deu errado!!!', 'O campo Serie é obrigatório.', 'error');
      return;  
      }else if (!this.formAvaliacao.value.CodNotaFiscal && !this.formAvaliacao.value.CodVGPlanilha) {
      Swal.fire('Ops, Algo deu errado!!!', 'Preencher o campo "Nota Fiscal" ou "Código Planilha" é obrigatório.', 'error');
      return;       
     }else if(this.formAvaliacao.value.dataInicial == ''){
      Swal.fire('Ops, Algo deu errado!!!', 'O campo "Data Inicial" é obrigatório.', 'error');
      return;
    }else if(this.formAvaliacao.value.dataFinal == ''){
      Swal.fire('Ops, Algo deu errado!!!', 'O campo "Data Final" é obrigatório.', 'error');  
      return;       
	  }else if(this.formAvaliacao.value.dataInicial > this.formAvaliacao.value.dataFinal){
      Swal.fire(
      'Ops, Algo deu errado!!!',
      'A Data Inicial não pode ser maior que a Data Final.',
      'error'
      );
      return;      
    }else{
      this.searchfunc()
    }
  }

  /*
   searchfunc(){
    let dadosSearch = {
        filial:this.formAvaliacao.value.filial,
        dataInicial : this.formAvaliacao.value.dataInicial,
        dataFinal : this.formAvaliacao.value.dataFinal,
        movimento : this.formAvaliacao.value.movimento,
        notafiscal:this.formAvaliacao.value.notaFiscal,
    }
    this.comunicacaoService.setSerchDadosForm(dadosSearch);
  }*/


  searchfunc(){

    let dadosSearch = {      

        filial:this.formAvaliacao.value.filial,
        CodNotaFiscal: this.formAvaliacao.value.CodNotaFiscal,
        CodSerie : this.formAvaliacao.value.CodSerie,
        CodVGPlanilha : this.formAvaliacao.value.CodVGPlanilha,
        DtInicio : this.formAvaliacao.value.dataInicial,
        DtFim : this.formAvaliacao.value.dataFinal       
    }
    this.comunicacaoService.setSerchDadosForm(dadosSearch);
    //console.log(dadosSearch)
   }
 }

