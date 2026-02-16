import { Component } from '@angular/core';
import { Button } from 'primeng/button';
import { Dialog } from 'primeng/dialog';
import { DynamicFormComponent } from '../../shared/components/dynamic-form.component';
import { FormField } from '../../shared/models/form-config.model';
import { USER_MANAGEMENT_CONFIG } from '../../config/user-management-config';

@Component({
  selector: 'app-user-management',
  standalone: true,
  templateUrl: './user-management.html',
  imports: [Button, Dialog, DynamicFormComponent]
})
export class UserManagement {
  visible: boolean = false;

  managementConfig: FormField[] = USER_MANAGEMENT_CONFIG;

  showDialog() {
    this.visible = true;
  }

  handleServiceSubmit(data: any) {
    console.log('New Service Data:', data);
    this.visible = false;
    // logic to add service to list would go here
  }
}
