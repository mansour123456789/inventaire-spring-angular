import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EntrepiseComponent } from './entrepise.component';

describe('EntrepiseComponent', () => {
  let component: EntrepiseComponent;
  let fixture: ComponentFixture<EntrepiseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EntrepiseComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EntrepiseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
