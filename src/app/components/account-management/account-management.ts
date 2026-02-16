import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-account-management',
  standalone: true,
  template: `
    <div class="card">
        <h2>Account Management</h2>
        <p>Manage your account settings here.</p>
        <router-outlet></router-outlet>
    </div>
  `,
  imports: [RouterOutlet]
})
export class AccountManagement { }
