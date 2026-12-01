import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListaJogosComponente } from './lista-jogos-componente';

describe('ListaJogosComponente', () => {
  let component: ListaJogosComponente;
  let fixture: ComponentFixture<ListaJogosComponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaJogosComponente],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaJogosComponente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
