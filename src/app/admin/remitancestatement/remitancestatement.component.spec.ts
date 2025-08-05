import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RemitancestatementComponent } from './remitancestatement.component';

describe('RemitancestatementComponent', () => {
  let component: RemitancestatementComponent;
  let fixture: ComponentFixture<RemitancestatementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RemitancestatementComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RemitancestatementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
