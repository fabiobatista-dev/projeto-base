import { HttpClient } from '@angular/common/http';
import { EventEmitter, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ComunicacaoService {
  utilCompVariaveisURL = new EventEmitter<any>();
  serchDadosForm = new EventEmitter<any>();
  versionamento = new EventEmitter
  
  setUtilCompVariaveisURL(vl: any) {
    this.utilCompVariaveisURL.emit(vl);
  }

  setSerchDadosForm(vl: any) {
  this.serchDadosForm.emit(vl);
  }
  
  setVersionamento(dados: boolean){
    this.versionamento.emit(dados)
  }
}
