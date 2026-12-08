import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { NgForm } from '@angular/forms';
import { of } from 'rxjs';
import { DataStorageService } from '../../core/services/data-storage.service';
import { RegistrationComponent } from './registration.component';

describe('RegistrationComponent', () => {
  let component: RegistrationComponent;
  let fixture: ComponentFixture<RegistrationComponent>;
  let dataStorageService: jasmine.SpyObj<DataStorageService>;

  beforeEach(async () => {
    dataStorageService = jasmine.createSpyObj<DataStorageService>('DataStorageService', [
      'fetchDemographicData',
    ]);
    dataStorageService.fetchDemographicData.and.returnValue(
      of({ response: { status: 'ACTIVATED' } })
    );
    await TestBed.configureTestingModule({
      imports: [RegistrationComponent],
      providers: [
        provideRouter([]),
        { provide: DataStorageService, useValue: dataStorageService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(RegistrationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create and render the stop-listing form sections', () => {
    expect(component).toBeTruthy();
    const text = fixture.nativeElement.textContent;
    const sectionTitles = component.formConfig.sections.flatMap((section) => [
      ...(section.title ? [section.title] : []),
      ...(section.cards ?? []).map((card) => card.title),
    ]);

    sectionTitles.forEach((title) => expect(text).toContain(title));
  });

  it('requires only NIN/AIN and shows valid status for activated records', () => {
    component.validateSubject();
    expect(component.validationMessage).toBe(component.formConfig.messages.enterNinAin);

    component.formData['ninAin'] = '12345678901';
    component.validateSubject();
    expect(component.validationMessage).toBe(component.formConfig.messages.invalidNinAin);

    component.formData['ninAin'] = '12345678901234';
    component.validateSubject();
    fixture.detectChanges();

    expect(component.validationMessage).toBe(component.formConfig.messages.ninAinValid);
    expect(component.isNinAinValid).toBeTrue();
    expect(fixture.nativeElement.querySelector('.validation-profile-icon')).not.toBeNull();
    expect(dataStorageService.fetchDemographicData).toHaveBeenCalledOnceWith('12345678901234');
    expect(fixture.nativeElement.querySelector('#dateOfBirth').required).toBeFalse();
  });

  it('does not mark non-activated records as valid', () => {
    dataStorageService.fetchDemographicData.and.returnValue(
      of({ response: { status: 'DEACTIVATED' } })
    );
    component.formData['ninAin'] = '12345678901234';

    component.validateSubject();
    fixture.detectChanges();

    expect(component.validationMessage).toBe(
      component.formConfig.messages.ninAinNotActivated
    );
    expect(component.isNinAinValid).toBeFalse();
    expect(fixture.nativeElement.querySelector('.validation-profile-icon')).toBeNull();
  });

  it('marks an activated record valid when declaredAsDeceased is N', () => {
    dataStorageService.fetchDemographicData.and.returnValue(
      of({ response: { status: 'ACTIVATED', identity: { declaredAsDeceased: 'N' } } })
    );
    component.formData['ninAin'] = '12345678901234';

    component.validateSubject();
    fixture.detectChanges();

    expect(component.isNinAinValid).toBeTrue();
    expect(component.validationMessage).toBe(component.formConfig.messages.ninAinValid);
    expect(fixture.nativeElement.querySelector('.validation-profile-icon')).not.toBeNull();
  });

  it('blocks activated records marked as deceased', () => {
    dataStorageService.fetchDemographicData.and.returnValue(
      of({ response: { status: 'ACTIVATED', identity: { declaredAsDeceased: 'Y' } } })
    );
    component.formData['ninAin'] = '12345678901234';

    component.validateSubject();
    fixture.detectChanges();

    expect(component.isNinAinValid).toBeFalse();
    expect(component.validationMessage).toBe(component.formConfig.messages.ninAinDeceased);
    expect(fixture.nativeElement.querySelector('.validation-profile-icon')).toBeNull();
  });

  it('shows a not-present message when the response contains the no-record error', () => {
    dataStorageService.fetchDemographicData.and.returnValue(
      of({
        response: null,
        errors: [{
          errorCode: 'MVS-040',
          message: 'Received response from IDREPO with error: No Record(s) found',
        }],
      })
    );
    component.formData['ninAin'] = '12345678901234';

    component.validateSubject();
    fixture.detectChanges();

    expect(component.isNinAinValid).toBeFalse();
    expect(component.validationMessage).toBe(component.formConfig.messages.ninAinNotPresent);
    expect(fixture.nativeElement.querySelector('.validation-profile-icon')).toBeNull();
  });

  it('shows field-specific feedback for invalid regex values', () => {
    const invalidFields = [
      ['#ninAin', 'A1234567890123', 'Invalid NIN/AIN.'],
      ['#comments', 'ok', 'Invalid Comments.'],
      ['#email', 'not-an-email', 'Invalid Email Address.'],
      ['#phoneNumber', '12345678', 'Invalid Phone Number.'],
    ] as const;

    for (const [selector, value, message] of invalidFields) {
      const field = fixture.nativeElement.querySelector(selector) as
        | HTMLInputElement
        | HTMLTextAreaElement;
      field.value = value;
      field.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(fixture.nativeElement.textContent).toContain(message);
    }
  });

  it('requires comments only when Other is selected as the reason', () => {
    const reason = fixture.nativeElement.querySelector('#reason') as HTMLSelectElement;
    const comments = fixture.nativeElement.querySelector('#comments') as HTMLTextAreaElement;

    expect(comments.required).toBeFalse();

    reason.value = 'Other';
    reason.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    expect(comments.required).toBeTrue();
    expect(fixture.nativeElement.textContent).toContain(
      'Comments are required when Other is selected.'
    );
  });

  it('creates a named request-body preview with uploaded file bytes after valid submission', async () => {
    component.formData['ninAin'] = '12345678901234';
    component.formData['reason'] = 'Defect';
    component.formData['requestedEntity'] = 'NIRA';
    component.formData['comments'] = 'Request details';
    component.formData['email'] = 'person@example.com';
    component.formData['phoneNumber'] = '123456789';
    component.formData['declaration'] = true;
    component.uploadedFiles = [
      new File(['document'], 'support.pdf', { type: 'application/pdf' }),
    ];
    const form = {
      form: { markAllAsTouched: jasmine.createSpy('markAllAsTouched') },
      invalid: false,
    } as unknown as NgForm;

    await component.submitApplication(form);

    expect(component.requestPreviewOpen).toBeTrue();
    expect(component.requestBody).toEqual(jasmine.objectContaining({
      ninAin: '12345678901234',
      dateOfBirth: '',
      reason: 'Defect',
      requestedEntity: 'NIRA',
      comments: 'Request details',
      email: 'person@example.com',
      countryCode: '+256',
      phoneNumber: '123456789',
      declaration: true,
      supportingDocuments: [
        jasmine.objectContaining({
          fileName: 'support.pdf',
          document: [100, 111, 99, 117, 109, 101, 110, 116],
          value: 'support.pdf',
          format: 'pdf',
        }),
      ],
    }));
    expect(component.requestBody?.supportingDocuments[0].type).toMatch(/^DOC\d{3}$/);
  });

  it('tracks selected supporting documents and allows removing them', () => {
    const file = new File(['test'], 'support.pdf', { type: 'application/pdf' });
    const input = fixture.nativeElement.querySelector(
      '#supportingDocuments'
    ) as HTMLInputElement;
    Object.defineProperty(input, 'files', { value: [file] });

    component.onFilesSelected({ target: input } as unknown as Event);
    expect(component.uploadedFiles.map((uploadedFile) => uploadedFile.name)).toEqual([
      'support.pdf',
    ]);

    component.removeFile(0);
    expect(component.uploadedFiles).toEqual([]);
  });

  it('previews image uploads with bounded zoom and closes the preview', () => {
    const image = new File(['image'], 'photo.png', { type: 'image/png' });
    const bodyOverflow = document.body.style.overflow;
    const documentOverflow = document.documentElement.style.overflow;
    spyOn(URL, 'createObjectURL').and.returnValue('blob:preview');
    const revokeObjectUrl = spyOn(URL, 'revokeObjectURL');

    expect(component.isImageFile(image)).toBeTrue();
    component.openFilePreview(image);
    expect(component.previewImageUrl).toBe('blob:preview');
    expect(document.body.style.overflow).toBe('hidden');
    expect(document.documentElement.style.overflow).toBe('hidden');

    component.zoomOut();
    expect(component.previewZoom).toBe(0.75);
    for (let index = 0; index < 5; index++) {
      component.zoomOut();
    }
    expect(component.previewZoom).toBe(component.minPreviewZoom);

    for (let index = 0; index < 20; index++) {
      component.zoomIn();
    }
    expect(component.previewZoom).toBe(component.maxPreviewZoom);

    component.closeDocumentPreview();
    expect(component.previewImageUrl).toBeNull();
    expect(revokeObjectUrl).toHaveBeenCalledWith('blob:preview');
    expect(document.body.style.overflow).toBe(bodyOverflow);
    expect(document.documentElement.style.overflow).toBe(documentOverflow);
  });

  it('previews PDF uploads in a scrollable document viewer', () => {
    const pdf = new File(['pdf content'], 'support.pdf', { type: 'application/pdf' });
    const bodyOverflow = document.body.style.overflow;
    const documentOverflow = document.documentElement.style.overflow;
    spyOn(URL, 'createObjectURL').and.returnValue('blob:pdf-preview');
    const revokeObjectUrl = spyOn(URL, 'revokeObjectURL');

    expect(component.isPdfFile(pdf)).toBeTrue();
    expect(component.isPreviewableFile(pdf)).toBeTrue();
    component.openFilePreview(pdf);
    fixture.detectChanges();

    const frame = fixture.nativeElement.querySelector('.preview-dialog iframe') as HTMLIFrameElement;
    expect(frame).not.toBeNull();
    expect(frame.title).toBe(component.formConfig.pdfPreview.documentTitle);
    expect(fixture.nativeElement.querySelector('.preview-dialog .preview-toolbar')).toBeNull();
    expect(getComputedStyle(fixture.nativeElement.querySelector('.preview-stage')).overflow)
      .toBe('auto');
    expect(document.body.style.overflow).toBe('hidden');
    expect(document.documentElement.style.overflow).toBe('hidden');

    component.closeDocumentPreview();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.preview-dialog iframe')).toBeNull();
    expect(revokeObjectUrl).toHaveBeenCalledWith('blob:pdf-preview');
    expect(document.body.style.overflow).toBe(bodyOverflow);
    expect(document.documentElement.style.overflow).toBe(documentOverflow);
  });

  it('zooms the preview with the mouse wheel without scrolling the page', () => {
    const preventDefault = jasmine.createSpy('preventDefault');
    const stopPropagation = jasmine.createSpy('stopPropagation');

    component.onPreviewWheel({
      deltaY: -100,
      preventDefault,
      stopPropagation,
    } as unknown as WheelEvent);
    expect(component.previewZoom).toBe(1.25);

    component.onPreviewWheel({
      deltaY: 100,
      preventDefault,
      stopPropagation,
    } as unknown as WheelEvent);
    expect(component.previewZoom).toBe(1);
    expect(preventDefault).toHaveBeenCalledTimes(2);
    expect(stopPropagation).toHaveBeenCalledTimes(2);
  });

  it('returns to home when cancel is selected', () => {
    const router = TestBed.inject(Router);
    spyOn(router, 'navigate').and.returnValue(Promise.resolve(true));

    component.cancelApplication();

    expect(router.navigate).toHaveBeenCalledWith(['/home']);
  });
});
