import {
  Component,
  forwardRef,
  ViewChild,
  ElementRef,
  input,
  output,
  signal,
  inject,
  computed,
  OnDestroy,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { CommonModule } from '@angular/common';
import { YearMonthPickerComponent } from './year-month-picker.component';
import { YearMonth } from '../types';
import { DisplayFormatService } from '../services/display-format.service';

@Component({
  selector: 'ngx-mat-year-month-picker',
  standalone: true,
  template: `
    <mat-form-field
      appearance="outline"
      class="year-month-field"
      [class.full-width]="computedFullWidth()"
      [style.width]="
        !computedFullWidth()
          ? typeof width() === 'number'
            ? width() + 'px'
            : width()
          : '100%'
      "
      #fieldRef
      (click)="openPicker($event)"
    >
      <mat-label>{{ label() }}</mat-label>
      <input
        matInput
        [value]="getDisplayValue(valueSignal())"
        [placeholder]="placeholder()"
        readonly
      />
      <mat-icon matSuffix class="calendar-icon" aria-hidden="true"
        >calendar_today</mat-icon
      >
    </mat-form-field>
  `,
  styles: [
    `
      .year-month-field {
        min-width: 200px;
      }

      .year-month-field.full-width {
        width: 100% !important;
        min-width: unset;
      }

      .calendar-icon {
        pointer-events: none;
      }
    `,
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => YearMonthFieldComponent),
      multi: true,
    },
  ],
  imports: [CommonModule, MatFormFieldModule, MatInputModule, MatIconModule],
})
export class YearMonthFieldComponent implements ControlValueAccessor, OnDestroy {
  @ViewChild('fieldRef', { static: true }) fieldRef!: ElementRef;

  label = input<string>('Select Year/Month');
  placeholder = input<string>('Click to select');
  minYear = input<number | undefined>();
  maxYear = input<number | undefined>();
  baseYear = input<number | undefined>();
  disabled = input<boolean>(false);
  presentLabel = input<string>('Present');
  presentValue = input<boolean>(false);
  showPresentToggle = input<boolean>(false);
  presentValueChange = output<boolean>();

  // Button labels for translation
  okLabel = input<string>('OK');
  clearLabel = input<string>('Clear');

  // Width configuration
  width = input<string | number>('auto');
  fullWidth = input<boolean>(true);

  // Computed fullWidth that automatically becomes false when width is set
  computedFullWidth = computed(() => {
    const widthValue = this.width();
    return widthValue === 'auto' ? this.fullWidth() : false;
  });

  valueSignal = signal<YearMonth | null>(null);
  private disabledState = signal(false);
  isDisabled = computed(() => this.disabled() || this.disabledState());
  private overlayRef: OverlayRef | null = null;

  private overlay = inject(Overlay);
  private displayFormatService = inject(DisplayFormatService);

  getDisplayValue(value: YearMonth | null): string {
    // If present is true, show "Present" instead of the value
    if (this.presentValue()) {
      return this.presentLabel();
    }
    return this.displayFormatService.formatYearMonth(value);
  }

  openPicker(event: MouseEvent): void {
    if (this.isDisabled()) return;

    this.closePicker();

    // Get the clicked mat-form-field element
    const formFieldElement = event.currentTarget as HTMLElement;

    // Safety check for null currentTarget (e.g., in tests)
    if (!formFieldElement) {
      return;
    }

    // Find the text field wrapper within the form field for more precise positioning
    const textFieldWrapper = formFieldElement.querySelector(
      '.mat-mdc-text-field-wrapper',
    );
    const targetElement = textFieldWrapper || formFieldElement;

    // Create overlay positioned relative to the text field wrapper
    const positionStrategy = this.overlay
      .position()
      .flexibleConnectedTo(targetElement)
      .withPositions([
        {
          originX: 'start',
          originY: 'bottom',
          overlayX: 'start',
          overlayY: 'top',
          offsetY: 8,
        },
        {
          originX: 'start',
          originY: 'top',
          overlayX: 'start',
          overlayY: 'bottom',
          offsetY: -8,
        },
      ]);

    this.overlayRef = this.overlay.create({
      positionStrategy,
      scrollStrategy: this.overlay.scrollStrategies.reposition(),
      hasBackdrop: true,
      backdropClass: 'cdk-overlay-transparent-backdrop',
    });

    // Create picker component
    const pickerPortal = new ComponentPortal(YearMonthPickerComponent);
    const pickerRef = this.overlayRef.attach(pickerPortal);

    // Set the current value and present state
    pickerRef.instance.writeValue(this.valueSignal());
    pickerRef.instance.setPresentLabel(this.presentLabel());
    pickerRef.instance.setPresentValue(this.presentValue());
    pickerRef.instance.setShowPresentToggle(this.showPresentToggle());

    // Set button labels for translation
    pickerRef.instance.setOkLabel(this.okLabel());
    pickerRef.instance.setClearLabel(this.clearLabel());

    // Set the baseYear if provided
    if (this.baseYear() !== undefined) {
      pickerRef.instance.setBaseYear(this.baseYear());
    }

    // Forward year limits to the dialog (inputs can't be bound through a portal)
    pickerRef.setInput('minYear', this.minYear());
    pickerRef.setInput('maxYear', this.maxYear());

    // Subscribe to onChange to handle value updates
    pickerRef.instance.registerOnChange((value: YearMonth | null) => {
      // Only update if the value has actually changed
      const currentValue = this.valueSignal();
      if (JSON.stringify(currentValue) !== JSON.stringify(value)) {
        // Update the internal value signal
        this.valueSignal.set(value);
        // Call onChange and onTouched when value changes
        this.onChange(value);
        this.onTouched();
      }
      // Don't auto-close - let user manually close with OK button
    });

    // Subscribe to present value changes
    pickerRef.instance.presentValueChange.subscribe((checked: boolean) => {
      this.presentValueChange.emit(checked);
      this.onTouched();

      // Clear the value when present is selected, but don't close the popup
      if (checked) {
        // Clear the value when present is selected
        this.valueSignal.set(null);
        this.onChange(null);
      }
    });

    // Subscribe to cancel button
    pickerRef.instance.cancelClicked.subscribe(() => {
      this.closePicker();
    });

    // Subscribe to ok button
    pickerRef.instance.okClicked.subscribe(() => {
      const currentValue = pickerRef.instance.getCurrentValue();
      if (currentValue && currentValue.year) {
        // Only update if the value has actually changed
        const existingValue = this.valueSignal();
        if (JSON.stringify(existingValue) !== JSON.stringify(currentValue)) {
          this.valueSignal.set(currentValue);
          this.onChange(currentValue);
          this.onTouched();
        }
      }
      this.closePicker();
    });

    // Close on backdrop click
    this.overlayRef.backdropClick().subscribe(() => {
      this.closePicker();
    });

    // Close on ESC key
    this.overlayRef.keydownEvents().subscribe((event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        this.closePicker();
      }
    });
  }

  private closePicker(): void {
    if (this.overlayRef) {
      this.overlayRef.dispose();
      this.overlayRef = null;
    }
  }

  ngOnDestroy(): void {
    this.closePicker();
  }

  writeValue(value: YearMonth | null): void {
    this.valueSignal.set(value);
  }

  // eslint-disable-next-line no-unused-vars
  private onChange: (value: YearMonth | null) => void = () => {};
  private onTouched: () => void = () => {};

  registerOnChange(
    // eslint-disable-next-line no-unused-vars
    fn: (value: YearMonth | null) => void,
  ): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabledState.set(isDisabled);
  }
}
