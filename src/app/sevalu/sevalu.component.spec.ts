import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { SevaluComponent } from './sevalu.component';

describe('SevaluComponent', () => {
  let component: SevaluComponent;
  let fixture: ComponentFixture<SevaluComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SevaluComponent],
      imports: [CommonModule, FormsModule]
    });
    fixture = TestBed.createComponent(SevaluComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
