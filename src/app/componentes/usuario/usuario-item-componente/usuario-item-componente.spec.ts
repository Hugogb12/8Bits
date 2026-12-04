import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UsuarioItemComponente } from './usuario-item-componente';

describe('UsuarioItemComponente', () => {
  let component: UsuarioItemComponente;
  let fixture: ComponentFixture<UsuarioItemComponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UsuarioItemComponente],
    }).compileComponents();

    fixture = TestBed.createComponent(UsuarioItemComponente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
