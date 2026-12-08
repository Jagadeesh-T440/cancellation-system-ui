import { isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { formatDisplayUsername } from '../../app.util';
import englishMessages from '../../../assets/eng.json';
import { DialogComponent } from '../dialog/dialog.component';

interface StopListingApplication {
  requestId: string;
  reason: string;
  ninAin: string;
  date: string;
  status: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, DialogComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  readonly home = englishMessages.home;
  readonly logoutConfirmation = englishMessages.logoutConfirmation;
  readonly sections = this.home.sections;

  readonly applications: StopListingApplication[] = [];

  activeSection = this.sections[0];
  searchText = '';
  selectedStatus = this.home.allStatuses;
  isFilterOpen = false;
  isTermsDialogOpen = false;
  isLogoutConfirmationOpen = false;
  displayName = this.home.signedInUser;
  email = '';

  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: object
  ) {
    if (isPlatformBrowser(this.platformId)) {
      const username =
        localStorage.getItem('displayUsername') || localStorage.getItem('userId');
      this.displayName = formatDisplayUsername(username) || this.displayName;
      this.email = localStorage.getItem('userId') || '';
    }
  }

  get visibleApplications(): StopListingApplication[] {
    if (this.activeSection !== this.sections[0]) {
      return [];
    }

    const query = this.searchText.trim().toLowerCase();
    return this.applications.filter((application) => {
      const matchesQuery =
        !query ||
        Object.values(application).some((value) => value.toLowerCase().includes(query));
      const matchesStatus =
        this.selectedStatus === this.home.allStatuses ||
        application.status === this.selectedStatus;
      return matchesQuery && matchesStatus;
    });
  }

  refresh(): void {
    this.searchText = '';
    this.selectedStatus = this.home.allStatuses;
  }

  navigateToRegistration(): void {
    this.router.navigate(['/registration']);
  }

  openTermsDialog(): void {
    this.isTermsDialogOpen = true;
  }

  closeTermsDialog(): void {
    this.isTermsDialogOpen = false;
  }

  acceptTermsAndContinue(): void {
    this.closeTermsDialog();
    this.navigateToRegistration();
  }

  openLogoutConfirmation(): void {
    this.isLogoutConfirmationOpen = true;
  }

  closeLogoutConfirmation(): void {
    this.isLogoutConfirmationOpen = false;
  }

  confirmLogout(): void {
    this.closeLogoutConfirmation();
    this.logout();
  }

  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      const config = localStorage.getItem('config_url');
      localStorage.clear();
      if (config !== null) {
        localStorage.setItem('config_url', config);
      }
      sessionStorage.clear();
    }
    this.router.navigate(['/login']);
  }
}
