import { TestBed } from '@angular/core/testing';

import { AvaliaFornecedoresService } from './avalia-fornecedores.service';

describe('AvaliaFornecedoresService', () => {
  let service: AvaliaFornecedoresService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AvaliaFornecedoresService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
