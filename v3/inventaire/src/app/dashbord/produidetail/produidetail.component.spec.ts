import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProduidetailComponent } from './produidetail.component';

describe('ProduidetailComponent', () => {
  let component: ProduidetailComponent;
  let fixture: ComponentFixture<ProduidetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProduidetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProduidetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
