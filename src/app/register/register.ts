import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { User } from '../model/user.model';
import { AuthService } from '../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, RouterLink, CommonModule],
  templateUrl: './register.html',
})
export class RegisterComponent implements OnInit {
  public user = new User();
  confirmPassword?: string;
  myForm!: FormGroup;
  err: any;
  loading: boolean = false;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.myForm = this.formBuilder.group({
      username: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
    });
  }

  onRegister() {
    if (this.myForm.invalid) {
      return;
    }

    if (this.myForm.get('password')?.value !== this.myForm.get('confirmPassword')?.value) {
      this.err = 'Les mots de passe ne correspondent pas';
      return;
    }

    this.loading = true;
    this.err = '';

    this.authService.register(this.user).subscribe({
      next: (response) => {
        this.loading = false;
        alert('Inscription réussie! Vous pouvez maintenant vous connecter.');
        this.router.navigate(['/login']);
      },
      error: (error) => {
        this.loading = false;
        if (error.error && error.error.message) {
          this.err = error.error.message;
        } else {
          this.err = "Une erreur est survenue lors de l'inscription";
        }
      },
    });
  }
}
