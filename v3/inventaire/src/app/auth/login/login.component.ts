import { Component } from '@angular/core';
import { AuthService } from '../../servise/auth/auth.service';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthRoutingModule } from '../auth-routing.module';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-login',
  imports: [  CommonModule,
    FormsModule,
  ReactiveFormsModule ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
   loginForm: FormGroup;
  error: string = '';

  constructor( private fb: FormBuilder, private http: HttpClient,private router: Router) {
     this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }
  private apiUrl = 'http://localhost:7000/api/auth/login';

  
  login(email: string, password: string): Observable<any> {
    return this.http.post(`http://localhost:7000/api/auth/login`, { email, password });
  }

  onSubmit() {
    const email = this.loginForm.get('email')?.value;
    const password = this.loginForm.get('password')?.value;
    this.login(email, password).subscribe({
      next: (res) => {
        // Stocker le token et rediriger
        //localStorage.setItem('token', res.token);
        this.router.navigate(['/admin/dashboard']);
      },
      error: (err) => {
         console.error('Login error:', err);
          this.error = err.error?.message || 'Invalid login credentials';
      }
    });
  }
}
