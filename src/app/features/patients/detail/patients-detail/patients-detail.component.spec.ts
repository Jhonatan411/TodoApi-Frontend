import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientsDetailComponent } from './patients-detail.component';

describe('PatientsDetailComponent', () => {
  let component: PatientsDetailComponent;
  let fixture: ComponentFixture<PatientsDetailComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PatientsDetailComponent]
    });
    fixture = TestBed.createComponent(PatientsDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
