import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  loading = false;
  error: string | null = null;
  showPassword = false;
  isLoginMode = true;

  form = this.fb.group({
    name: [''],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: [''],
    role: ['EMPLOYEE', [Validators.required]]
  });

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {}

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  toggleMode(): void {
    this.isLoginMode = !this.isLoginMode;
    if (this.isLoginMode) {
      this.form.get('name')?.clearValidators();
      this.form.get('confirmPassword')?.clearValidators();
    } else {
      this.form.get('name')?.setValidators([Validators.required]);
      this.form.get('confirmPassword')?.setValidators([Validators.required]);
    }
    this.form.get('name')?.updateValueAndValidity();
    this.form.get('confirmPassword')?.updateValueAndValidity();
    this.error = null;
  }

  submit(): void {
    this.error = null;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    
    const { name, email, password, confirmPassword, role } = this.form.value;
    
    if (!this.isLoginMode && password !== confirmPassword) {
      this.error = 'Passwords do not match.';
      return;
    }

    this.loading = true;

    if (this.isLoginMode) {
      this.auth.login(email!, password!, role!).subscribe({
        next: () => {
          this.loading = false;
          this.router.navigate(['/admin']);
        },
        error: (err) => {
          this.loading = false;
          this.error = err?.error?.error || 'Login failed. Please check your credentials.';
        }
      });
    } else {
      this.auth.signup(name!, email!, password!, role!).subscribe({
        next: () => {
          this.loading = false;
          this.router.navigate(['/admin']);
        },
        error: (err) => {
          this.loading = false;
          this.error = err?.error?.error || 'Signup failed. Please try again.';
        }
      });
    }
  }
}
