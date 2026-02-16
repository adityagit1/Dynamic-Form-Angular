import { inject, Injectable } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { FormField } from '../models/form-config.model';

@Injectable({ providedIn: 'root' })
export class FormEngineService {
  private fb = inject(FormBuilder);

  createGroup(config: FormField[]): FormGroup {
    const group: any = {};
    config.forEach(field => {
      group[field.key] = new FormControl('', field.validation?.required ? Validators.required : null);
    });
    return this.fb.group(group);
  }
}