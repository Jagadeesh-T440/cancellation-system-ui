import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import englishMessages from '../../../assets/eng.json';

interface TermsSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

interface TermsAndConditionsConfig {
  title: string;
  sections: TermsSection[];
  acceptanceLabel: string;
  cancel: string;
  accept: string;
}

@Component({
  selector: 'app-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dialog.component.html',
  styleUrl: './dialog.component.css',
})
export class DialogComponent {
  @Output() readonly cancelled = new EventEmitter<void>();
  @Output() readonly accepted = new EventEmitter<void>();

  readonly termsAndConditions =
    englishMessages.termsAndConditions as TermsAndConditionsConfig;

  termsAccepted = false;

  cancel(): void {
    this.cancelled.emit();
  }

  accept(): void {
    if (this.termsAccepted) {
      this.accepted.emit();
    }
  }
}
