import { Component } from '@angular/core';
import { SIGNUP_FORM_CONFIG } from '../../config/signup-config';
import { DynamicFormComponent } from '../../shared/components/dynamic-form.component';
import { Router } from '@angular/router';

@Component({
    selector: 'app-signup',
    imports: [DynamicFormComponent],
    standalone: true,
    templateUrl: './signup.html',
    styleUrl: './signup.css',
})
export class Signup {
    signupConfig = SIGNUP_FORM_CONFIG;

    constructor(private router: Router) { }

    handleSignup(data: any) {
        console.log('Attempting Signup:', data);
        // Add validation for password match manually if needed, or handle in backend
        if (data.password !== data.confirmPassword) {
            alert('Passwords do not match!');
            return;
        }
        this.router.navigate(['/dashboard'])

    }

    navigateToLogin() {
        this.router.navigate(['/login']);
    }
}
