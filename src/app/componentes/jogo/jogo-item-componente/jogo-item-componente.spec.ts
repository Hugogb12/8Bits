import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JogoItemComponente } from './jogo-item-componente';

describe('JogoItemComponente', () => {
  let component: JogoItemComponente;
  let fixture: ComponentFixture<JogoItemComponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JogoItemComponente],
    }).compileComponents();

    fixture = TestBed.createComponent(JogoItemComponente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
