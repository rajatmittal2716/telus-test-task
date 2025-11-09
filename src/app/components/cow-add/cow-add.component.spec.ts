import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CowAddComponent } from './cow-add.component';

describe('CowAddComponent', () => {
  let component: CowAddComponent;
  let fixture: ComponentFixture<CowAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CowAddComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CowAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
