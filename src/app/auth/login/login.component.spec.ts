import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginComponent } from './login.component';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('enables login only when the user ID and password are filled', () => {
    const loginButton = fixture.nativeElement.querySelector(
      'button[type="submit"]'
    ) as HTMLButtonElement;

    expect(loginButton.disabled).toBeTrue();

    component.username = 'mvs_officer1';
    fixture.detectChanges();
    expect(loginButton.disabled).toBeTrue();

    component.password = 'password';
    fixture.detectChanges();
    expect(loginButton.disabled).toBeFalse();

    component.password = '  ';
    fixture.detectChanges();
    expect(loginButton.disabled).toBeTrue();
  });
});
