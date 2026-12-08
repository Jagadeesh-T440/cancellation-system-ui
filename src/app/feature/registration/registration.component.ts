import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnDestroy, PLATFORM_ID } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { DataStorageService } from '../../core/services/data-storage.service';
import { formatDisplayUsername } from '../../app.util';
import englishMessages from '../../../assets/eng.json';
import registrationFieldConfig from '../../../assets/registration_field.json';

type RegistrationFieldType =
  | 'text'
  | 'date'
  | 'email'
  | 'tel'
  | 'select'
  | 'textarea'
  | 'file'
  | 'checkbox'
  | 'validate';

interface RegistrationField {
  name: string;
  type: RegistrationFieldType;
  label?: string;
  required?: boolean;
  requiredWhen?: {
    field: string;
    equals: string | boolean;
  };
  errorMessage?: string;
  invalidMessage?: string;
  options?: string[];
  placeholder?: string;
  pattern?: string;
  wrapperClass?: string;
  accept?: string;
  multiple?: boolean;
  uploadIcon?: string;
  uploadedDocumentsLabel?: string;
  previewLabel?: string;
  removeLabel?: string;
}

interface RegistrationCard {
  title: string;
  className: string;
  gridClass?: string;
  fields: RegistrationField[];
}

interface RegistrationSection {
  type: 'fields' | 'cards' | 'actions';
  title?: string;
  className?: string;
  gridClass?: string;
  requiredIndicator?: boolean;
  fields?: RegistrationField[];
  cards?: RegistrationCard[];
  cancelLabel?: string;
  submitLabel?: string;
}

interface RegistrationFormConfig {
  title: string;
  subtitle: string;
  sections: RegistrationSection[];
  messages: {
    enterNinAin: string;
    invalidNinAin: string;
    documentReadFailed: string;
    ninValidationFailed: string;
    validatingNinAin: string;
    ninAinValid: string;
    ninAinNotActivated: string;
    ninAinDeceased: string;
    ninAinNotPresent: string;
  };
  requestPreview: {
    title: string;
    close: string;
    closeAriaLabel: string;
  };
  imagePreview: {
    title: string;
    imageAlt: string;
    zoomIn: string;
    zoomOut: string;
    close: string;
  };
  pdfPreview: {
    title: string;
    documentTitle: string;
    close: string;
  };
}

interface RegistrationDocument {
  fileName: string;
  document: number[];
  value: string;
  format: string;
}

interface RegistrationRequestBody {
  ninAin: string;
  dateOfBirth: string;
  reason: string;
  requestedEntity: string;
  comments: string;
  email: string;
  countryCode: string;
  phoneNumber: string;
  declaration: boolean;
  supportingDocuments: RegistrationDocument[];
}

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './registration.component.html',
  styleUrl: './registration.component.css',
})
export class RegistrationComponent implements OnDestroy {
  readonly register = englishMessages.register;
  readonly logoutConfirmation = englishMessages.logoutConfirmation;
  readonly formConfig = registrationFieldConfig as RegistrationFormConfig;
  readonly formData: Record<string, string | boolean> = {
    ninAin: '',
    dateOfBirth: '',
    reason: '',
    requestedEntity: '',
    comments: '',
    email: '',
    countryCode: '+256',
    phoneNumber: '',
    declaration: false,
  };
  uploadedFiles: File[] = [];
  previewImageUrl: string | null = null;
  previewPdfUrl: SafeResourceUrl | null = null;
  private previewObjectUrl: string | null = null;
  private previewFile: File | null = null;
  private previousOverflow: { body: string; document: string } | null = null;
  previewZoom = 1;
  readonly minPreviewZoom = 0.5;
  readonly maxPreviewZoom = 3;
  submitted = false;
  isBuildingRequest = false;
  isValidatingSubject = false;
  isNinAinValid = false;
  validationMessage = '';
  submissionError = '';
  requestBody: RegistrationRequestBody | null = null;
  requestPreviewOpen = false;
  isLogoutConfirmationOpen = false;
  displayName = this.register.signedInUser;
  userEmail = '';

  constructor(
    private router: Router,
    private dataStorageService: DataStorageService,
    @Inject(DOCUMENT) private document: Document,
    @Inject(PLATFORM_ID) private platformId: object,
    private sanitizer: DomSanitizer
  ) {
    if (isPlatformBrowser(this.platformId)) {
      const username =
        localStorage.getItem('displayUsername') || localStorage.getItem('userId');
      this.displayName = formatDisplayUsername(username) || this.displayName;
      this.userEmail = localStorage.getItem('userId') || '';
    }
  }

  validateSubject(): void {
    if (this.isValidatingSubject) {
      return;
    }

    this.isNinAinValid = false;
    this.validationMessage = '';
    const ninField = this.getFieldDefinition('ninAin');
    const ninValue = String(this.formData['ninAin']).trim();

    if (!ninValue) {
      this.validationMessage = this.formConfig.messages.enterNinAin;
      return;
    }

    if (ninField.pattern && !new RegExp(ninField.pattern).test(ninValue)) {
      this.validationMessage = this.formConfig.messages.invalidNinAin;
      return;
    }

    this.validationMessage = '';
    this.isValidatingSubject = true;
    this.dataStorageService.fetchDemographicData(ninValue).subscribe({
      next: (response: unknown) => {
        this.applyDemographicValidation(response);
        this.isValidatingSubject = false;
      },
      error: (error: unknown) => {
        console.error('NIN/AIN validation request failed.', error);
        this.isNinAinValid = false;
        this.validationMessage = this.hasNoRecordError(error)
          ? this.formConfig.messages.ninAinNotPresent
          : this.formConfig.messages.ninValidationFailed;
        this.isValidatingSubject = false;
      },
    });
  }

  onFieldValueChange(fieldName: string): void {
    if (fieldName === 'ninAin') {
      this.isNinAinValid = false;
      this.validationMessage = '';
    }
  }

  private applyDemographicValidation(result: unknown): void {
    this.isNinAinValid = false;

    if (this.hasNoRecordError(result)) {
      this.validationMessage = this.formConfig.messages.ninAinNotPresent;
      return;
    }

    const declaredAsDeceased = this.getDeclaredAsDeceased(result);
    if (declaredAsDeceased.present && declaredAsDeceased.value === 'Y') {
      this.validationMessage = this.formConfig.messages.ninAinDeceased;
      return;
    }

    if (!this.hasActivatedStatus(result)) {
      this.validationMessage = this.formConfig.messages.ninAinNotActivated;
      return;
    }

    if (declaredAsDeceased.present && declaredAsDeceased.value !== 'N') {
      this.validationMessage = this.formConfig.messages.ninValidationFailed;
      return;
    }

    this.isNinAinValid = true;
    this.validationMessage = this.formConfig.messages.ninAinValid;
  }

  private hasActivatedStatus(result: unknown): boolean {
    if (!this.isRecord(result) || !this.isRecord(result['response'])) {
      return false;
    }

    const status = result['response']['status'];
    return typeof status === 'string' && status.trim().toUpperCase() === 'ACTIVATED';
  }

  private getDeclaredAsDeceased(result: unknown): { present: boolean; value: string } {
    if (!this.isRecord(result) || !this.isRecord(result['response'])) {
      return { present: false, value: '' };
    }

    const response = result['response'];
    const identity = response['identity'];
    if (this.isRecord(identity) && 'declaredAsDeceased' in identity) {
      const value = identity['declaredAsDeceased'];
      return {
        present: true,
        value: typeof value === 'string' ? value.trim().toUpperCase() : '',
      };
    }

    if ('declaredAsDeceased' in response) {
      const value = response['declaredAsDeceased'];
      return {
        present: true,
        value: typeof value === 'string' ? value.trim().toUpperCase() : '',
      };
    }

    return { present: false, value: '' };
  }

  private hasNoRecordError(result: unknown): boolean {
    const payload = this.isRecord(result) && this.isRecord(result['error'])
      ? result['error']
      : result;
    if (!this.isRecord(payload) || !Array.isArray(payload['errors'])) {
      return false;
    }

    return payload['errors'].some((error) => {
      if (!this.isRecord(error)) {
        return false;
      }

      const code = error['errorCode'];
      const message = error['message'];
      return code === 'MVS-040' ||
        (typeof message === 'string' &&
          message.toLowerCase().includes('no record(s) found'));
    });
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
  }

  showFieldError(field: RegistrationField, form: NgForm): boolean {
    const required = this.isFieldRequired(field);
    if (!required && !field.pattern) {
      return false;
    }

    if (field.type === 'file') {
      return this.submitted && required && this.uploadedFiles.length === 0;
    }

    const control = form.controls[field.name];
    return Boolean(
      control?.invalid &&
      (this.submitted || control.dirty || control.touched)
    );
  }

  isFieldRequired(field: RegistrationField): boolean {
    if (field.required) {
      return true;
    }

    const condition = field.requiredWhen;
    return Boolean(
      condition && this.formData[condition.field] === condition.equals
    );
  }

  getFieldErrorMessage(field: RegistrationField, form: NgForm): string {
    const control = form.controls[field.name];
    return control?.errors?.['pattern'] || control?.errors?.['email']
      ? field.invalidMessage ?? field.errorMessage ?? ''
      : field.errorMessage ?? field.invalidMessage ?? '';
  }

  private getFieldDefinition(name: string): RegistrationField {
    for (const section of this.formConfig.sections) {
      const field = section.fields?.find((item) => item.name === name);
      if (field) {
        return field;
      }

      for (const card of section.cards ?? []) {
        const cardField = card.fields.find((item) => item.name === name);
        if (cardField) {
          return cardField;
        }
      }
    }

    throw new Error(`Registration field "${name}" is missing from registration_field.json.`);
  }

  isImageFile(file: File): boolean {
    return file.type.startsWith('image/') || /\.(png|jpe?g)$/i.test(file.name);
  }

  isPdfFile(file: File): boolean {
    return file.type === 'application/pdf' || /\.pdf$/i.test(file.name);
  }

  isPreviewableFile(file: File): boolean {
    return this.isImageFile(file) || this.isPdfFile(file);
  }

  openFilePreview(file: File): void {
    if (!this.isPreviewableFile(file)) {
      return;
    }

    this.closeDocumentPreview();
    this.previewFile = file;
    this.previewObjectUrl = URL.createObjectURL(file);
    if (this.isImageFile(file)) {
      this.previewImageUrl = this.previewObjectUrl;
      this.previewZoom = 1;
    } else {
      this.previewPdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
        `${this.previewObjectUrl}#toolbar=0&navpanes=0`
      );
    }
    this.lockPageScroll();
  }

  private lockPageScroll(): void {
    this.previousOverflow = {
      body: this.document.body.style.overflow,
      document: this.document.documentElement.style.overflow,
    };
    this.document.body.style.overflow = 'hidden';
    this.document.documentElement.style.overflow = 'hidden';
  }

  zoomIn(): void {
    this.previewZoom = Math.min(this.previewZoom + 0.25, this.maxPreviewZoom);
  }

  zoomOut(): void {
    this.previewZoom = Math.max(this.previewZoom - 0.25, this.minPreviewZoom);
  }

  onPreviewWheel(event: WheelEvent): void {
    event.preventDefault();
    event.stopPropagation();

    if (event.deltaY < 0) {
      this.zoomIn();
    } else if (event.deltaY > 0) {
      this.zoomOut();
    }
  }

  closeDocumentPreview(): void {
    if (this.previewObjectUrl) {
      URL.revokeObjectURL(this.previewObjectUrl);
    }

    this.previewObjectUrl = null;
    this.previewImageUrl = null;
    this.previewPdfUrl = null;
    this.previewFile = null;
    this.previewZoom = 1;
    if (this.previousOverflow) {
      this.document.body.style.overflow = this.previousOverflow.body;
      this.document.documentElement.style.overflow = this.previousOverflow.document;
      this.previousOverflow = null;
    }
  }

  onFilesSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      this.uploadedFiles = [...this.uploadedFiles, ...Array.from(input.files)];
      input.value = '';
    }
  }

  removeFile(index: number): void {
    if (this.previewFile === this.uploadedFiles[index]) {
      this.closeDocumentPreview();
    }

    this.uploadedFiles = this.uploadedFiles.filter((_, fileIndex) => fileIndex !== index);
  }

  ngOnDestroy(): void {
    this.closeDocumentPreview();
  }

  async submitApplication(form: NgForm): Promise<void> {
    this.submitted = true;
    this.requestPreviewOpen = false;
    this.requestBody = null;
    this.submissionError = '';
    form.form.markAllAsTouched();

    if (
      this.isBuildingRequest ||
      !this.isNinAinValid ||
      form.invalid ||
      this.uploadedFiles.length === 0
    ) {
      return;
    }

    this.isBuildingRequest = true;
    try {
      const supportingDocuments = await Promise.all(
        this.uploadedFiles.map((file) => this.createDocumentPayload(file))
      );
      this.requestBody = {
        ninAin: String(this.formData['ninAin']).trim(),
        dateOfBirth: String(this.formData['dateOfBirth']),
        reason: String(this.formData['reason']),
        requestedEntity: String(this.formData['requestedEntity']),
        comments: String(this.formData['comments']),
        email: String(this.formData['email']),
        countryCode: String(this.formData['countryCode']),
        phoneNumber: String(this.formData['phoneNumber']),
        declaration: this.formData['declaration'] === true,
        supportingDocuments,
      };
      this.requestPreviewOpen = true;
    } catch (error) {
      console.error('Failed to read supporting documents for the request body.', error);
      this.submissionError = this.formConfig.messages.documentReadFailed;
    } finally {
      this.isBuildingRequest = false;
    }
  }

  private async createDocumentPayload(file: File): Promise<RegistrationDocument> {
    const reader = new FileReader();
    const document = await new Promise<number[]>((resolve, reject) => {
      reader.onload = () => {
        if (!(reader.result instanceof ArrayBuffer)) {
          reject(new Error(`Unable to read "${file.name}" as binary data.`));
          return;
        }

        resolve(Array.from(new Uint8Array(reader.result)));
      };
      reader.onerror = () => reject(reader.error ?? new Error(`Unable to read "${file.name}".`));
      reader.onabort = () => reject(new Error(`Reading "${file.name}" was aborted.`));
      reader.readAsArrayBuffer(file);
    });

    return {
      fileName: file.name,
      document,
      value: file.name,
      format: file.name.split('.').pop() || '',
    };
  }

  closeRequestPreview(): void {
    this.requestPreviewOpen = false;
  }

  cancelApplication(): void {
    this.router.navigate(['/home']);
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
