import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CowDetailsListingComponent } from './cow-details-listing.component';

describe('CowDetailsListingComponent', () => {
  let component: CowDetailsListingComponent;
  let fixture: ComponentFixture<CowDetailsListingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CowDetailsListingComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CowDetailsListingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
