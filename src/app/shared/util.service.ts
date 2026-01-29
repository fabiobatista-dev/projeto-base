import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { throwError,BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UtilService {
  [x: string]: any;
  
  apiUrl = '';

  //Variaveis da URL
  private dadosU: any
  private componentePermissaoList: any
  
  
  constructor(
    private http : HttpClient
   ) { 
    if (window.location.hostname != "localhost") {
      this.apiUrl = "https://websigas.amazongas.com.br/intranet/API-GATEWAY/"
    } else {

    sessionStorage.setItem('loginToken', 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpYXQiOjE3Njk2ODUyNjUsImV4cCI6MTc2OTc0NTU5OSwicGhvbmUiOm51bGx9.O5K3IJQ6nPr10hUkoGCGQ7tkbFGTTxApQhvDE8SbVdU')    
    this.apiUrl = "api/"
    }
  }

  defineOptions() {
    let httpOptions = {
      headers: new HttpHeaders({ 'Content-Type': 'application/json', 'token': sessionStorage.getItem("loginToken") || '' },),
      options: { reportProgress: true, event: true }
    }
    return httpOptions
  }

  getVersao() : Observable<any>{
    //TELA -> 29 = Agendamento granel
    let jsonBory = {
        codTela : "36" //id da tela no banco de dados   select * from versao_tela_sigas;
    }
    return this.http.post(this.apiUrl+"Sigasweb/API-Generico/index.php/getVersaoTela",jsonBory,this.defineOptions())
  }

  getPermissao(jsonDados : any) : Observable<any>{    
    return this.http.post(this.apiUrl+"Sigasweb/API-Generico/index.php/getPermissao-componentes-telas",jsonDados,this.defineOptions())
  }

  getComponentePermissao(){

    //DadosUrl 
    this.pegaVariaveisPassadasPeloSite()
    let codusuario = this.dadosU.codusuario


    //BEGIN GET PEMISSÃO TELAS
    let jsonDadosPermissao = {
     codTela: 257,   //CODIGO DA TELA TABELA "CPD_TB_MENU"
     codUsuario: codusuario
    }

    return this.componentePermissaoList
  }
  
  getCidade(jsonBory : any = null) : Observable<any>{
    jsonBory = {
      codCidade : ""  
    }
      return this.http.post(this.apiUrl+"Sigasweb/API-Generico/index.php/getCidade",jsonBory,this.defineOptions())
  }

    getFiliais(): Observable<any> {
      this.pegaVariaveisPassadasPeloSite()
      let filiaisAcessoWeb = this.dadosU.filiaisAcessesso
      let jsonBory = {
        FiliaisAcessoWeb: filiaisAcessoWeb,
        Coligada: 1
      }
      return this.http.post(this.apiUrl + "Sigasweb/API-Generico/index.php/getFiliaisColigada", jsonBory, this.defineOptions())
    }

    
     getSerieNf(): Observable<any>{
    return this.http.get(this.apiUrl + "Sigasweb/Modulo-Faturamento/index-MonitorNFe.php/monitorNfe-serie-read", this.defineOptions())
    }

    

    handleError(error: HttpErrorResponse) {
      let errorMessage = '';
      if (error.error instanceof ErrorEvent) {
        // Erro ocorreu no lado do client
        errorMessage = `Erro Cliente: ` + error.error.message;
      } else {
        // Erro ocorreu no lado do servidor
        errorMessage = `Erro Servidor - Código do erro: ${error.status}, ` + `menssagem: ${error.message}`;
      }
      
      return throwError(errorMessage);
    };
    
     //OBTER DADOS DA URL
  pegaVariaveisPassadasPeloSite() {
    var variaveis: Array<any> = window.location.search.substring(1).split('&');

    this.dadosU = {
      codusuario: null,
      filiaisAcessesso: null,
      codDepartamento: null,
      baseFilial: null,
      filialUser: null
    }
  
    for (let i = 0; i < variaveis.length; i++) {
      var nomeVariavel = variaveis[i].split('=')[0];
      var valorVariavel = variaveis[i].split('=')[1];

      //Setar variaveis
      if (nomeVariavel == 'FiliaisAcessoWeb') {
        this.dadosU.filiaisAcessesso = valorVariavel

      } else
        if (nomeVariavel == 'codUsuario') {
          this.dadosU.codusuario = valorVariavel

        } else
          if (nomeVariavel == 'idDepartamento') {
            this.dadosU.codDepartamento = valorVariavel

          } else
            if (nomeVariavel == 'ufUsuario') {
              this.dadosU.baseFilial = valorVariavel

              switch (valorVariavel) {
                case 'AM':
                  this.dadosU.filialUser = 1
                  break;
                case 'RO':
                  this.dadosU.filialUser = 2
                  break;
                case 'AC':
                  this.dadosU.filialUser = 3
                  break;
                case 'RR':
                  this.dadosU.filialUser = 6
                  break;
                case 'ST':
                  this.dadosU.filialUser = 9
                  break;
                case 'VS':
                  this.dadosU.filialUser = 10
                 break;
                case 'JT':
                  this.dadosU.filialUser = 11
                 break;

              }

            }
    }
    return this.dadosU
  }

   //=================== LOAD ==========================//
  // variavel para controle de apresentação do painel de Loading...
  private loadingBS = new BehaviorSubject<boolean>(false)

/* Controle de Apresentação Painel Loading... */
  isLoading(value: boolean){
    this.loadingBS.next(value)
  }
 
  /* Start Painel Loading... */
  getIsLoading(){
    return this.loadingBS
  }


 
  //================== END LOAD ========================//
}
