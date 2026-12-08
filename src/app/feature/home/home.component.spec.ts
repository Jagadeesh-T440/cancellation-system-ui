import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { formatDisplayUsername } from '../../app.util';
import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create and show an empty applications for review state', () => {
    expect(component).toBeTruthy();
    expect(fixture.nativeElement.textContent).toContain('Applications for Review');
    expect(component.applications).toEqual([]);
    expect(fixture.nativeElement.querySelector('.empty-state').textContent).toContain(
      'No applications to display.'
    );
  });

  it('formats the entered username for display', () => {
    expect(formatDisplayUsername('mvs-officer_1.name@example.org')).toBe('MVS OFFICER 1 NAME');
  });

  it('shows the status filter when Filters is clicked', () => {
    const filterButton: HTMLButtonElement =
      fixture.nativeElement.querySelector('.filter-wrap button');
    filterButton.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('#status-filter')).toBeTruthy();
  });

  it('requires terms acceptance before navigating to registration', () => {
    const router = TestBed.inject(Router);
    spyOn(router, 'navigate').and.returnValue(Promise.resolve(true));
    const submitButton: HTMLButtonElement =
      fixture.nativeElement.querySelector('.submit-button');

    submitButton.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('app-dialog')).toBeTruthy();
    expect(fixture.nativeElement.textContent).toContain('Terms and Conditions');
    expect(router.navigate).not.toHaveBeenCalled();

    const acceptButton = fixture.nativeElement.querySelector(
      '.accept-button'
    ) as HTMLButtonElement;
    const checkbox = fixture.nativeElement.querySelector(
      '.terms-acceptance input'
    ) as HTMLInputElement;
    expect(acceptButton.disabled).toBeTrue();

    checkbox.click();
    fixture.detectChanges();
    expect(acceptButton.disabled).toBeFalse();

    acceptButton.click();
    expect(router.navigate).toHaveBeenCalledWith(['/registration']);
  });

  it('clears the session and navigates to login on logout', () => {
    const router = TestBed.inject(Router);
    spyOn(router, 'navigate').and.returnValue(Promise.resolve(true));
    localStorage.setItem('authToken', 'test-token');
    localStorage.setItem('config_url', '{"BASE_URL":"https://api.example.test"}');
    sessionStorage.setItem('sessionActive', 'true');

    component.logout();

    expect(localStorage.getItem('authToken')).toBeNull();
    expect(localStorage.getItem('config_url')).toBe('{"BASE_URL":"https://api.example.test"}');
    expect(sessionStorage.getItem('sessionActive')).toBeNull();
    expect(router.navigate).toHaveBeenCalledWith(['/login']);
  });

  it('only logs out after confirming the logout prompt', () => {
    const router = TestBed.inject(Router);
    spyOn(router, 'navigate').and.returnValue(Promise.resolve(true));
    localStorage.setItem('authToken', 'test-token');
    sessionStorage.setItem('sessionActive', 'true');

    fixture.nativeElement.querySelector('.logout-button').click();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain(
      'Are you sure you want to log out?'
    );
    expect(router.navigate).not.toHaveBeenCalled();

    fixture.nativeElement.querySelector('.logout-confirmation-no').click();
    fixture.detectChanges();
    expect(localStorage.getItem('authToken')).toBe('test-token');

    fixture.nativeElement.querySelector('.logout-button').click();
    fixture.detectChanges();
    fixture.nativeElement.querySelector('.logout-confirmation-yes').click();

    expect(localStorage.getItem('authToken')).toBeNull();
    expect(sessionStorage.getItem('sessionActive')).toBeNull();
    expect(router.navigate).toHaveBeenCalledWith(['/login']);
  });
});
