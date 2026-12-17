import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrabhuparamparaComponent } from './prabhuparampara.component';

describe('PrabhuparamparaComponent', () => {
  let component: PrabhuparamparaComponent;
  let fixture: ComponentFixture<PrabhuparamparaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrabhuparamparaComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PrabhuparamparaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
