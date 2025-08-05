import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserQuestionDetailsComponent } from './user-question-details.component';

describe('UserQuestionDetailsComponent', () => {
  let component: UserQuestionDetailsComponent;
  let fixture: ComponentFixture<UserQuestionDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserQuestionDetailsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserQuestionDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
