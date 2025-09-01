import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ZonedetailComponent } from './zonedetail.component';

describe('ZonedetailComponent', () => {
  let component: ZonedetailComponent;
  let fixture: ComponentFixture<ZonedetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ZonedetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ZonedetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
