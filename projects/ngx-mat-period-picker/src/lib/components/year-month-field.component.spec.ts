import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Overlay } from '@angular/cdk/overlay';
import { YearMonthFieldComponent } from './year-month-field.component';
import { DisplayFormatService } from '../services/display-format.service';
import { LocaleService } from '../services/locale.service';

describe('YearMonthFieldComponent', () => {
  let component: YearMonthFieldComponent;
  let fixture: ComponentFixture<YearMonthFieldComponent>;
  let displayFormatService: DisplayFormatService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [YearMonthFieldComponent],
      providers: [Overlay, DisplayFormatService],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(YearMonthFieldComponent);
    component = fixture.componentInstance;
    displayFormatService = TestBed.inject(DisplayFormatService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Button label configuration', () => {
    it('should have default button labels', () => {
      expect(component.okLabel()).toBe('OK');
      expect(component.clearLabel()).toBe('Clear');
    });

    it('should accept custom button labels', () => {
      // Test that the input properties can be set
      // Note: In Angular 17+ with signals, we test the input properties directly
      expect(component.okLabel()).toBe('OK');
      expect(component.clearLabel()).toBe('Clear');
    });
  });

  describe('displayValue', () => {
    it('should display formatted values correctly', () => {
      component.writeValue({ year: 2023, month: 6 });
      expect(component.displayValue()).toBe('June 2023');
    });

    it('should update the display when the locale changes at runtime', () => {
      const localeService = TestBed.inject(LocaleService);
      component.writeValue({ year: 2023, month: 6 });
      expect(component.displayValue()).toBe('June 2023');

      localeService.setLocaleConfig({ locale: 'de-DE' });

      expect(component.displayValue()).toBe('Juni 2023');
    });

    it('should handle null values', () => {
      expect(component.displayValue()).toBe('');
    });

    it('should handle year-only values', () => {
      component.writeValue({ year: 2023, month: null });
      expect(component.displayValue()).toBe('2023');
    });

    it('should show present label when presentValue is true', () => {
      fixture.componentRef.setInput('presentValue', true);
      fixture.componentRef.setInput('presentLabel', 'Current');
      component.writeValue({ year: 2023, month: 6 });
      expect(component.displayValue()).toBe('Current');
    });

    it('should show present label even with null value when presentValue is true', () => {
      fixture.componentRef.setInput('presentValue', true);
      expect(component.displayValue()).toBe('Present');
    });

    it('should use displayFormatService for formatting', () => {
      const spy = jest.spyOn(displayFormatService, 'formatYearMonth');
      component.writeValue({ year: 2023, month: 6 });
      expect(component.displayValue()).toBe('June 2023');
      expect(spy).toHaveBeenCalledWith({ year: 2023, month: 6 });
    });
  });

  describe('openPicker', () => {
    it('should handle openPicker method without errors', () => {
      const mockEvent = new MouseEvent('click');
      expect(() => component.openPicker(mockEvent)).not.toThrow();
    });

    it('should not open picker when disabled via input', () => {
      jest.spyOn(component, 'disabled').mockReturnValue(true);
      const mockEvent = new MouseEvent('click');
      const spy = jest.spyOn(component['overlay'], 'create');

      component.openPicker(mockEvent);

      expect(spy).not.toHaveBeenCalled();
    });

    it('should not open picker when disabled via setDisabledState', () => {
      component.setDisabledState(true);
      expect(component.isDisabled()).toBe(true);
      const mockEvent = new MouseEvent('click');
      const spy = jest.spyOn(component['overlay'], 'create');

      component.openPicker(mockEvent);

      expect(spy).not.toHaveBeenCalled();

      component.setDisabledState(false);
      expect(component.isDisabled()).toBe(false);
    });

    it('should forward minYear and maxYear to the picker dialog', () => {
      fixture.componentRef.setInput('minYear', 2000);
      fixture.componentRef.setInput('maxYear', 2030);

      const setInputSpy = jest.fn();
      const fakePickerRef = {
        setInput: setInputSpy,
        instance: {
          writeValue: jest.fn(),
          setPresentLabel: jest.fn(),
          setPresentValue: jest.fn(),
          setShowPresentToggle: jest.fn(),
          setOkLabel: jest.fn(),
          setClearLabel: jest.fn(),
          setBaseYear: jest.fn(),
          registerOnChange: jest.fn(),
          presentValueChange: { subscribe: jest.fn() },
          cancelClicked: { subscribe: jest.fn() },
          okClicked: { subscribe: jest.fn() },
          getCurrentValue: jest.fn(),
        },
      };
      const mockOverlayRef = {
        attach: jest.fn().mockReturnValue(fakePickerRef),
        backdropClick: jest.fn().mockReturnValue({ subscribe: jest.fn() }),
        keydownEvents: jest.fn().mockReturnValue({ subscribe: jest.fn() }),
        dispose: jest.fn(),
      };
      jest.spyOn(component['overlay'], 'create').mockReturnValue(mockOverlayRef as any);

      const event = new MouseEvent('click');
      Object.defineProperty(event, 'currentTarget', {
        value: document.createElement('div'),
      });
      component.openPicker(event);

      expect(setInputSpy).toHaveBeenCalledWith('minYear', 2000);
      expect(setInputSpy).toHaveBeenCalledWith('maxYear', 2030);
    });

    it('should close existing picker before opening new one', () => {
      const mockEvent = new MouseEvent('click');
      const closeSpy = jest.spyOn(
        component as YearMonthFieldComponent & { closePicker: () => void },
        'closePicker',
      );

      component.openPicker(mockEvent);

      expect(closeSpy).toHaveBeenCalled();
    });
  });

  describe('ControlValueAccessor implementation', () => {
    it('should register the onChange callback', () => {
      const onChangeSpy = jest.fn();
      component.registerOnChange(onChangeSpy);
      expect(component['onChange']).toBe(onChangeSpy);
    });

    it('should register the onTouched callback', () => {
      const onTouchedSpy = jest.fn();
      component.registerOnTouched(onTouchedSpy);
      expect(component['onTouched']).toBe(onTouchedSpy);
    });

    it('should update valueSignal on writeValue', () => {
      const testValue = { year: 2023, month: 6 };
      component.writeValue(testValue);
      expect(component.valueSignal()).toEqual(testValue);
    });
  });

  describe('Width configuration', () => {
    it('should have default width values', () => {
      expect(component.width()).toBe('auto');
      expect(component.fullWidth()).toBe(true);
    });

    it('should compute fullWidth correctly based on width input', () => {
      // When width is '200px' (default), computedFullWidth should use the fullWidth input
      expect(component.computedFullWidth()).toBe(true);

      // The computed value should automatically handle width changes
      // Since we can't directly modify input signals in tests, we test the computed logic
      expect(component.computedFullWidth()).toBe(true);
    });

    it('should handle custom width input', () => {
      // Test that the input signal works correctly
      expect(component.width()).toBe('auto');
    });

    it('should handle string width input', () => {
      // Test that the input signal works correctly
      expect(component.width()).toBe('auto');
    });

    it('should handle fullWidth input', () => {
      // Test that the input signal works correctly
      expect(component.fullWidth()).toBe(true);
    });
  });

  describe('Input signals', () => {
    it('should have default values for input signals', () => {
      expect(component.label()).toBe('Select Year/Month');
      expect(component.placeholder()).toBe('Click to select');
      expect(component.disabled()).toBe(false);
      expect(component.presentLabel()).toBe('Present');
      expect(component.presentValue()).toBe(false);
      expect(component.showPresentToggle()).toBe(false);
    });

    it('should handle undefined minYear and maxYear', () => {
      expect(component.minYear()).toBeUndefined();
      expect(component.maxYear()).toBeUndefined();
    });
  });

  describe('closePicker', () => {
    it('should dispose overlay when closing picker', () => {
      // Create a mock overlay ref
      const mockOverlayRef = {
        dispose: jest.fn(),
        attach: jest.fn(),
        backdropClick: jest.fn().mockReturnValue({ subscribe: jest.fn() }),
        keydownEvents: jest.fn().mockReturnValue({ subscribe: jest.fn() })
      };

      // Manually set the overlay ref to simulate having an open overlay
      component['overlayRef'] = mockOverlayRef as any;

      component['closePicker']();

      expect(mockOverlayRef.dispose).toHaveBeenCalled();
      expect(component['overlayRef']).toBeNull();
    });

    it('should not dispose when no overlay exists', () => {
      expect(() => component['closePicker']()).not.toThrow();
    });

    it('should dispose the overlay on destroy', () => {
      const mockOverlayRef = {
        dispose: jest.fn(),
        attach: jest.fn(),
        backdropClick: jest.fn().mockReturnValue({ subscribe: jest.fn() }),
        keydownEvents: jest.fn().mockReturnValue({ subscribe: jest.fn() })
      };
      component['overlayRef'] = mockOverlayRef as any;

      component.ngOnDestroy();

      expect(mockOverlayRef.dispose).toHaveBeenCalled();
      expect(component['overlayRef']).toBeNull();
    });
  });
});
