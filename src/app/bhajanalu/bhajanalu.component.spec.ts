import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BhajanaluComponent } from './bhajanalu.component';

describe('BhajanaluComponent', () => {
  let component: BhajanaluComponent;
  let fixture: ComponentFixture<BhajanaluComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BhajanaluComponent]
    });
    fixture = TestBed.createComponent(BhajanaluComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
