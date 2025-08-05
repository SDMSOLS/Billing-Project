import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductParameterComponent } from './product-parameter.component';

describe('ProductParameterComponent', () => {
  let component: ProductParameterComponent;
  let fixture: ComponentFixture<ProductParameterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductParameterComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductParameterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
