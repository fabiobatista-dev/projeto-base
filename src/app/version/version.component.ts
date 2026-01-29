/*import { Component } from '@angular/core';

@Component({
  selector: 'app-version',
  standalone: true,
  imports: [],
  templateUrl: './version.component.html',
  styleUrl: './version.component.css'
})
export class VersionComponent {

}*/

import { Component, OnInit } from '@angular/core';
import { ComunicacaoService } from '../service/comunicacao.service';
import { UtilService } from '../shared/util.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-version',
  standalone: true,
  imports: [],
  templateUrl: './version.component.html',
  styleUrl: './version.component.css'
})
export class VersionComponent implements OnInit {

   VERSAO : string = '1.0.0' //old 
   
  constructor(
    private comunicacaoService:ComunicacaoService,
    private utilService:UtilService
  ) { }

  ngOnInit(): void {
      //CHAMAR FUNÇÃO QUE EXECUTA DE 5 EM 5 MINUTOS
    //CASO ENQUANTO ESTIVER DIFERENTE AS VERSÕES
    this.verificaVersao()
    
    //EXECUTAR A PRIMEIRA VEZ
      this.utilService.getVersao().subscribe(version=>{
      if (this.VERSAO !== version[0].tx_versao){
        Swal.fire({
            title: 'ATENÇÃO!!!',
            html:
                '<p>Está tela precisa ser atualizada para o melhor funcionamento.</p> ' +
                '<p>Saiba como limpar o cache:</p> ' +
                '<p><a class="text-primary" target="_blank" href="https://docs.google.com/document/d/1ucv4S5_lEwlgmRC17Pk8026bOMBXBewzVS7fs5cLcHA/edit?usp=sharing">Limpar cache no Chrome  - Clique aqui.</a></p> '+
                '<p><a class="text-primary" target="_blank" href="https://docs.google.com/document/d/1d0CQQd6966RErVmGU9bzhBAhfqRw8nVPKlQ_CNC1IDc/edit?usp=sharing">Limpar cache no FireFox - Clique aqui.</a></p> '+
                '<p>Em caso de dúvidas entre em contato com a equipe do CPD.</p> ' +
                '<font color="#00AA00">Para assistir um video explicativo</font> <br> <a target="_blank" href="https://drive.google.com/file/d/1C5ZfNnmkNhMCrD7-OukkUxgizubVn-ro/view?usp=sharing"><label class="text-primary">Clique aqui.<label></a> ',
          
            showClass: {
              popup: 'animate__animated animate__fadeInDown'
            },
            hideClass: {
              popup: 'animate__animated animate__fadeOutUp'
            }
          })
        }  
      })    
  }

  verificaVersao(){
    //BEGIN VERSÃO
    //OBS: DEVE TROCAR DE VERSÃO TODA VEZ QUE FIZER ALTERAÇÃO, DISPARANDO ASSIM UMA MENSAGEM PAR O USUARIO REALIZAR A LIMPEZA DE CACHE DA MAQUINA DELE
    //EX: TEVE ALTERAÇÃO NA TELA
    //DEVO MODIFICAR O VALOR DA VARIAVEL "VERSAO", QUE ERA 1.0.0 PARA 1.0.1 E ATUALIZAR A BASE DE DADOS COM A NOVA VERSÃO.
    this.utilService.getVersao().subscribe(version=>{
      if (this.VERSAO !== version[0].tx_versao){
        setTimeout(() => { //AGENDAR EXECUÇÃO        
          Swal.fire({
            title: 'ATENÇÃO!!!',
            html:
            '<p>Está tela precisa ser atualizada para o melhor funcionamento.</p> ' +
                  '<p>Saiba como limpar o cache:</p> ' +
                  '<p><a class="text-primary" target="_blank" href="https://docs.google.com/document/d/1ucv4S5_lEwlgmRC17Pk8026bOMBXBewzVS7fs5cLcHA/edit?usp=sharing">Limpar cache no Chrome  - Clique aqui.</a></p> '+
                  '<p><a class="text-primary" target="_blank" href="https://docs.google.com/document/d/1d0CQQd6966RErVmGU9bzhBAhfqRw8nVPKlQ_CNC1IDc/edit?usp=sharing">Limpar cache no FireFox - Clique aqui.</a></p> '+
                  '<p>Em caso de dúvidas entre em contato com a equipe do CPD.</p> ' +
                  '<font color="#00AA00">Para assistir um video explicativo<font> <br> <a target="_blank" href="https://drive.google.com/file/d/1C5ZfNnmkNhMCrD7-OukkUxgizubVn-ro/view?usp=sharing"><label class="text-primary">Clique aqui.<label></a> ',
            showClass: {
              popup: 'animate__animated animate__fadeInDown'
            },
            hideClass: {
              popup: 'animate__animated animate__fadeOutUp'
            }
          })
    
        }, 300000);  //EXECUATAR DE 5 em 5 MINUTO CASO AS VERSÕES SEJAM DIFERENTES   
        this.comunicacaoService.setVersionamento(false) //COMUNICAÇÃO
       
      }    
    
    
    })
    
    
    //END VERSÃO
    }
    
}


