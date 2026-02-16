import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators, FormArray } from '@angular/forms';

// PrimeNG 21 Direct Imports (Note: Names are simpler now)
import { Button } from 'primeng/button';
import { InputText } from 'primeng/inputtext';
import { Select } from 'primeng/select'; // Dropdown is now 'Select' in v21
import { MultiSelect } from 'primeng/multiselect';
import { Checkbox } from 'primeng/checkbox';
import { Password } from 'primeng/password';
import { RadioButton } from 'primeng/radiobutton';
import { IconField } from 'primeng/iconfield';
import { InputIcon } from 'primeng/inputicon';
import { DatePicker } from 'primeng/datepicker';
import { Tooltip } from 'primeng/tooltip';
import { FormField } from '../models/form-config.model';

@Component({
  selector: 'app-dynamic-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    Button,
    InputText,
    Select,
    MultiSelect,
    Checkbox,
    Password,
    RadioButton,
    IconField,
    InputIcon,
    DatePicker,
    Tooltip
  ],
  styleUrl: './dynamic-form.component.css',
  template: `
    <div class="card p-6 shadow-sm border-round surface-card">
      
      @if (formGroup) {
        <form [formGroup]="formGroup" (ngSubmit)="submit()" class="flex flex-column gap-4">

          <!-- Action Bar -->
          @if (isArray) {
              <!-- Action Bar for Array Mode -->
              <div class="flex justify-content-between align-items-center pb-3 border-bottom-1 surface-border sticky top-0 z-5 surface-card">
                  <span class="text-xl font-medium text-900">Details</span>
                  <div class="flex gap-2">
                      <p-button type="button" icon="pi pi-plus" label="Add Item" severity="secondary" [outlined]="true" (onClick)="addItem()"></p-button>
                      <p-button type="submit" label="Save" icon="pi pi-check" [disabled]="formGroup.invalid"></p-button>
                  </div>
              </div>
          }
          
          <!-- Reusable Template for Fields -->
          <ng-template #fieldTemplate let-group>
            <div class="formgrid grid">
              @for (field of config; track field.key) {
                <div [class]="'col-12 md:col-' + (field.colSpan || 12)" [class.hidden]="field.hideIf && field.hideIf(group.value)">
                  <div class="field flex flex-column gap-2" [ngClass]="field.className">
                    <label [for]="isArray ? (field.key + '_' + group.parent?.controls?.indexOf(group)) : field.key" class="font-medium text-secondary">
                      {{ field.label }}
                      @if (field.required) {
                        <span class="text-red-500">*</span>
                      }
                    </label>

                    @switch (field.type) {
                      @case ('text') {
                        @if (field.props?.['icon']) {
                          <p-iconField iconPosition="left">
                            <p-inputIcon [class]="field.props?.['icon']" />
                            <input pInputText [formControl]="group.get(field.key)" [id]="field.key" 
                                 [class]="field.props?.['styleClass'] || 'w-full'" 
                                 [placeholder]="field.props?.['placeholder'] || ''" />
                          </p-iconField>
                        } @else {
                          <input pInputText [formControl]="group.get(field.key)" [id]="field.key" 
                                 [class]="field.props?.['styleClass'] || 'w-full'" 
                                 [placeholder]="field.props?.['placeholder'] || ''" />
                        }
                      }
                      @case ('password') {
                        @if (field.props?.['icon']) {
                          <p-iconField iconPosition="left">
                            <p-inputIcon [class]="field.props?.['icon']" />
                            <p-password [formControl]="group.get(field.key)" [id]="field.key"
                                     [feedback]="false" [toggleMask]="true" 
                                     [placeholder]="field.props?.['placeholder'] || ''"
                                     styleClass="w-full"
                                     class="block w-full"
                                     [inputStyleClass]="'w-full ' + (field.props?.['styleClass'] || '')"></p-password>
                          </p-iconField>
                        } @else {
                          <p-password [formControl]="group.get(field.key)" [id]="field.key"
                                     [feedback]="false" [toggleMask]="true" 
                                     [placeholder]="field.props?.['placeholder'] || ''"
                                     styleClass="w-full"
                                     class="block w-full"
                                     [inputStyleClass]="'w-full ' + (field.props?.['styleClass'] || '')"></p-password>
                        }
                      }
                      @case ('dropdown') {
                        @if (field.props?.['multiselect']) {
                          <p-multiSelect [options]="field.options" [formControl]="group.get(field.key)" 
                                        optionLabel="label" optionValue="value"
                                        [styleClass]="field.props?.['styleClass'] || 'w-full'"
                                        [placeholder]="field.props?.['placeholder'] || 'Choose...'"></p-multiSelect>
                        } @else {
                          <p-select [options]="field.options" [formControl]="group.get(field.key)" 
                                   optionLabel="label" optionValue="value"
                                   [class]="field.props?.['styleClass'] || 'w-full'"
                                   [placeholder]="field.props?.['placeholder'] || 'Choose...'"></p-select>
                        }
                      }
                      @case ('checkbox') {
                        <div class="flex align-items-center gap-2">
                          <p-checkbox [formControl]="group.get(field.key)" [binary]="true" [inputId]="field.key"
                                      [styleClass]="field.props?.['styleClass']"></p-checkbox>
                          <label [for]="field.key" class="mb-0">{{ field.props?.['label'] || field.label }}</label>
                        </div>
                      }
                      @case ('radio') {
                        <div class="flex flex-wrap gap-3">
                          @for (option of field.options; track option.value) {
                            <div class="flex align-items-center gap-2">
                              <p-radioButton 
                                [name]="field.key" 
                                [value]="option.value" 
                                [formControl]="group.get(field.key)" 
                                [inputId]="field.key + '_' + option.value">
                              </p-radioButton>
                              <label [for]="field.key + '_' + option.value" class="cursor-pointer">{{ option.label }}</label>
                            </div>
                          }
                        </div>
                      }
                      @case ('date') {
                        <p-datePicker [formControl]="group.get(field.key)" [id]="field.key" 
                          [styleClass]="field.props?.['styleClass'] || 'w-full'" 
                          [inputStyleClass]="'w-full'"
                          [placeholder]="field.props?.['placeholder'] || ''"
                          [showIcon]="true">
                        </p-datePicker>
                      }
                    }

                    @if (group.get(field.key)?.invalid && (group.get(field.key)?.touched || group.get(field.key)?.dirty)) {
                      @if (group.get(field.key)?.hasError('required')) {
                        <small class="text-red-500 text-xs font-semibold italic block mt-1">Field is required</small>
                      }
                      @if (group.get(field.key)?.hasError('email')) {
                        <small class="text-red-500 text-xs font-semibold italic block mt-1">Invalid email address</small>
                      }
                      @if (group.get(field.key)?.hasError('minlength')) {
                        <small class="text-red-500 text-xs font-semibold italic block mt-1">
                          Minimum length is {{ group.get(field.key)?.errors?.['minlength'].requiredLength }}
                        </small>
                      }
                    }
                  </div>
                </div>
              }
            </div>
          </ng-template>

          <!-- Main Structure -->
          @if (isArray) {
            <div formArrayName="items" class="flex flex-column gap-5">
              @for (control of items.controls; track $index) {
                <div class="border-1 surface-border border-round p-4 surface-50 relative" [formGroupName]="$index">
                  <div class="absolute top-0 right-0 m-2 z-1">
                    <p-button icon="pi pi-times" [rounded]="true" [text]="true" severity="danger" (onClick)="removeItem($index)" tooltipPosition="left" pTooltip="Remove Item"></p-button>
                  </div>
                  <ng-container *ngTemplateOutlet="fieldTemplate; context: { $implicit: control }"></ng-container>
                </div>
              }
            </div>
            

          } @else {
            <ng-container *ngTemplateOutlet="fieldTemplate; context: { $implicit: formGroup }"></ng-container>
          }


          @if (!isArray) {
            <div class="flex justify-content-end pt-4">
              <p-button type="submit" label="Save Data" icon="pi pi-check" [disabled]="formGroup.invalid"></p-button>
            </div>
          }
        </form>
      }
    </div>
  `
})
export class DynamicFormComponent implements OnInit {
  @Input() config: FormField[] = [];
  @Input() isArray: boolean = false;
  @Output() formSubmit = new EventEmitter<any>();
  formGroup!: FormGroup;

  ngOnInit() {
    if (this.isArray) {
      this.formGroup = new FormGroup({
        items: new FormArray([this.createGroup()])
      });
    } else {
      this.formGroup = this.createGroup();
    }
  }

  createGroup(): FormGroup {
    const group: any = {};
    this.config.forEach(f => {
      const initialValue = f.type === 'checkbox' ? false : '';

      const validators = [];
      if (f.validation?.required) validators.push(Validators.required);
      if (f.validation?.email) validators.push(Validators.email);
      if (f.validation?.minLength) validators.push(Validators.minLength(f.validation.minLength));
      if (f.validation?.maxLength) validators.push(Validators.maxLength(f.validation.maxLength));
      if (f.validation?.pattern) validators.push(Validators.pattern(f.validation.pattern));

      group[f.key] = new FormControl(initialValue, validators);
    });
    return new FormGroup(group);
  }

  get items(): FormArray {
    return this.formGroup.get('items') as FormArray;
  }



  addItem() {
    if (this.formGroup.invalid) {
      this.formGroup.markAllAsTouched();
      return;
    }
    this.items.push(this.createGroup());
  }

  removeItem(index: number) {
    if (this.items.length > 1) {
      this.items.removeAt(index);
    }
  }

  submit() {
    if (this.isArray) {
      this.formSubmit.emit(this.formGroup.get('items')?.value);
      console.log('Array Form Payload:', this.formGroup.get('items')?.value);
    } else {
      this.formSubmit.emit(this.formGroup.value);
      console.log('Single Form Payload:', this.formGroup.value);
    }
  }

  patchValue(value: any) {
    if (this.formGroup) {
      if (this.isArray && Array.isArray(value)) {
        // Clear existing items
        this.items.clear();
        // Add items for each value
        value.forEach(item => {
          const group = this.createGroup();
          group.patchValue(item);
          this.items.push(group);
        });
      } else {
        this.formGroup.patchValue(value);
      }
    }
  }
}