import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UtilService } from '../shared/util.service';
import { catchError, finalize, Observable, retry } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AvaliaFornecedoresService {
  APIASSESSORIA = 'Sigasweb/Modulo-Assessoria/index.php/'

  APIPRODUCAO = 'Sigasweb/Modulo-Producao/index-Planilha.php/'
   
  constructor(
    private httpClient: HttpClient,
    private utilService: UtilService
  ) { }   

/*

  AvaliacaoRead(jsonDados : any, csLoadInicial : boolean = true, csLoadFinal : boolean = false): Observable<any>{
    this.utilService.isLoading(csLoadInicial)  
    return this.httpClient.post(this.utilService.apiUrl + this.APIASSESSORIA + 'read-avaliacao-fornecedor', jsonDados,this.utilService.defineOptions())
      .pipe(
        retry(2),
        catchError(this.utilService.handleError),
        finalize(() => this.utilService.isLoading(csLoadFinal))
      )  
    }  
  
  AvaliacaoInsert(jsonDados : any, csLoadInicial : boolean = true, csLoadFinal : boolean = false): Observable<any>{
    this.utilService.isLoading(csLoadInicial)  
    return this.httpClient.post(this.utilService.apiUrl + this.APIASSESSORIA + 'insert-avaliacao-fornecedor', jsonDados,this.utilService.defineOptions())
      .pipe(
        retry(2),
        catchError(this.utilService.handleError),
        finalize(() => this.utilService.isLoading(csLoadFinal))
      )  
    }  
    
    AvaliacaoDelete(jsonDados : any, csLoadInicial : boolean = true, csLoadFinal : boolean = false): Observable<any>{
    this.utilService.isLoading(csLoadInicial)  
    return this.httpClient.post(this.utilService.apiUrl + this.APIASSESSORIA + 'delete-avaliacao-fornecedor', jsonDados,this.utilService.defineOptions())
      .pipe(
        retry(2),
        catchError(this.utilService.handleError),
        finalize(() => this.utilService.isLoading(csLoadFinal))
      )  
    }  

*/
    ProducaoPlanilhaRead(jsonDados : any, csLoadInicial : boolean = true, csLoadFinal : boolean = false): Observable<any>{
    this.utilService.isLoading(csLoadInicial)  
    return this.httpClient.post(this.utilService.apiUrl + this.APIPRODUCAO + 'planilha-search', jsonDados,this.utilService.defineOptions())
      .pipe(
        retry(2),
        catchError(this.utilService.handleError),
        finalize(() => this.utilService.isLoading(csLoadFinal))
      )  
    }  
  
  AvaliacaoInsert(jsonDados : any, csLoadInicial : boolean = true, csLoadFinal : boolean = false): Observable<any>{
    this.utilService.isLoading(csLoadInicial)  
    return this.httpClient.post(this.utilService.apiUrl + this.APIASSESSORIA + 'insert-avaliacao-fornecedor', jsonDados,this.utilService.defineOptions())
      .pipe(
        retry(2),
        catchError(this.utilService.handleError),
        finalize(() => this.utilService.isLoading(csLoadFinal))
      )  
    }  
    
    AvaliacaoDelete(jsonDados : any, csLoadInicial : boolean = true, csLoadFinal : boolean = false): Observable<any>{
    this.utilService.isLoading(csLoadInicial)  
    return this.httpClient.post(this.utilService.apiUrl + this.APIASSESSORIA + 'delete-avaliacao-fornecedor', jsonDados,this.utilService.defineOptions())
      .pipe(
        retry(2),
        catchError(this.utilService.handleError),
        finalize(() => this.utilService.isLoading(csLoadFinal))
      )  
    }  




}
