import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrganisationdetailsComponent } from './organisationdetails.component';

describe('OrganisationdetailsComponent', () => {
  let component: OrganisationdetailsComponent;
  let fixture: ComponentFixture<OrganisationdetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OrganisationdetailsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrganisationdetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
