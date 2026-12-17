import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmailAlertDashboard } from './email-alert-dashboard';

describe('EmailAlertDashboard', () => {
  let component: EmailAlertDashboard;
  let fixture: ComponentFixture<EmailAlertDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EmailAlertDashboard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmailAlertDashboard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
