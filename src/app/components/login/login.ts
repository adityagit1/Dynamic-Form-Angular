import { Component, inject, ViewChild } from '@angular/core';
import { LOGIN_FORM_CONFIG } from '../../config/login-config';
import { DynamicFormComponent } from '../../shared/components/dynamic-form.component';
import { Button } from 'primeng/button';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [DynamicFormComponent, Button],
  standalone: true,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  @ViewChild(DynamicFormComponent) form!: DynamicFormComponent;
  private readonly router = inject(Router)
  loginConfig = LOGIN_FORM_CONFIG;

  handleLogin(data: any) {
    console.log('Attempting Login witsgshsdav dsg ndfs gnfd gnfn dh:', data);
    this.router.navigate(['/dashboard'])
    // Here you would call your AuthService.login(data.email, data.password)
  }


  patchForm() {
    const dummyData = {
      email: 'admin@example.com',
      password: 'password123',
      role: 'admin',
      'multi-role': ['admin', 'user'],
      theme: 'dark',
      rememberMe: true
    };
    this.form.patchValue(dummyData);
  }


  navigateToSignup() {

  this.router.navigate(['/signup']);
  }
}
