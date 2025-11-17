import { Component, OnInit, signal } from '@angular/core';
import { RouterLink, RouterOutlet, Router } from '@angular/router';
import { AuthService } from './services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  protected readonly title = signal('AgenceVoyage');

  constructor(public authService: AuthService, private router: Router) {}

  ngOnInit() {
    // Load token/user on app initialization
    this.authService.loadToken();

    // Check if user is logged in, if not redirect to login
    if (!this.authService.isloggedIn) {
      this.router.navigate(['/login']);
    }
  }

  onLogout() {
    this.authService.logout();
  }
}
