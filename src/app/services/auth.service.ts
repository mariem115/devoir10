import { Injectable } from '@angular/core';
import { User } from '../model/user.model';
import { Router } from '@angular/router';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  public loggedUser!: string;
  public isloggedIn: Boolean = false;
  public roles!: string[];

  // Mock users stored in localStorage
  private USERS_KEY = 'registered_users';

  constructor(private router: Router) {
    // Initialize with a default admin user if no users exist
    this.initializeDefaultUsers();
    // Load user on service initialization
    this.loadToken();
  }

  private initializeDefaultUsers() {
    const users = this.getRegisteredUsers();
    if (users.length === 0) {
      // Add a default admin user
      const defaultUsers = [
        {
          username: 'admin',
          password: 'admin123',
          email: 'admin@voyage.com',
          role: 'ADMIN',
          enabled: true,
        },
        {
          username: 'user',
          password: 'user123',
          email: 'user@voyage.com',
          role: 'USER',
          enabled: true,
        },
      ];
      localStorage.setItem(this.USERS_KEY, JSON.stringify(defaultUsers));
    }
  }

  private getRegisteredUsers(): User[] {
    const usersJson = localStorage.getItem(this.USERS_KEY);
    return usersJson ? JSON.parse(usersJson) : [];
  }

  login(user: User): Observable<any> {
    // Simulate API call with delay
    return new Observable((observer) => {
      setTimeout(() => {
        const users = this.getRegisteredUsers();
        const foundUser = users.find(
          (u) => u.username === user.username && u.password === user.password
        );

        if (foundUser) {
          if (!foundUser.enabled) {
            observer.error({ error: { errorCause: 'disabled' } });
          } else {
            // Create a mock JWT token
            const mockToken = this.createMockToken(foundUser);

            // Save user session
            this.loggedUser = foundUser.username!;
            this.isloggedIn = true;
            this.roles = [foundUser.role || 'USER'];
            localStorage.setItem('currentUser', JSON.stringify(foundUser));

            observer.next({
              headers: {
                get: (headerName: string) => (headerName === 'Authorization' ? mockToken : null),
              },
            });
            observer.complete();
          }
        } else {
          observer.error({ error: { message: 'Invalid credentials' } });
        }
      }, 500); // Simulate network delay
    });
  }

  private createMockToken(user: User): string {
    // Create a simple mock token (not a real JWT, just for demonstration)
    const payload = {
      sub: user.username,
      roles: [user.role || 'USER'],
      exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24, // 24 hours
    };
    return 'Bearer mock.' + btoa(JSON.stringify(payload)) + '.token';
  }

  saveToken(jwt: string) {
    localStorage.setItem('jwt', jwt);
    this.isloggedIn = true;
  }

  logout() {
    this.loggedUser = undefined!;
    this.roles = undefined!;
    this.isloggedIn = false;
    localStorage.removeItem('jwt');
    localStorage.removeItem('currentUser');
    this.router.navigate(['/login']);
  }

  isAdmin(): Boolean {
    // First check if user is logged in
    if (!this.isloggedIn) {
      return false;
    }

    // Then check roles
    if (!this.roles) {
      const currentUser = this.getCurrentUser();
      return currentUser?.role === 'ADMIN';
    }
    return this.roles.indexOf('ADMIN') >= 0;
  }

  getCurrentUser(): User | null {
    const userJson = localStorage.getItem('currentUser');
    return userJson ? JSON.parse(userJson) : null;
  }

  register(user: User): Observable<any> {
    // Simulate API call with delay
    return new Observable((observer) => {
      setTimeout(() => {
        const users = this.getRegisteredUsers();

        // Check if username already exists
        const existingUser = users.find((u) => u.username === user.username);
        if (existingUser) {
          observer.error({ error: { message: 'Username already exists' } });
          return;
        }

        // Check if email already exists
        const existingEmail = users.find((u) => u.email === user.email);
        if (existingEmail) {
          observer.error({ error: { message: 'Email already exists' } });
          return;
        }

        // Add new user
        const newUser = {
          ...user,
          role: 'USER',
          enabled: true,
        };
        users.push(newUser);
        localStorage.setItem(this.USERS_KEY, JSON.stringify(users));

        observer.next({ status: 200, message: 'Registration successful' });
        observer.complete();
      }, 500);
    });
  }

  loadToken() {
    const currentUser = this.getCurrentUser();
    if (currentUser) {
      this.loggedUser = currentUser.username!;
      this.isloggedIn = true;
      this.roles = [currentUser.role || 'USER'];
    }
  }
}
