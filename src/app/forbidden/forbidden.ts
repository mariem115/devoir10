import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-forbidden',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container mt-5">
      <div class="row justify-content-center">
        <div class="col-md-6 text-center">
          <div class="alert alert-danger" role="alert">
            <h1 class="display-4">🚫 Accès Refusé</h1>
            <hr />
            <p class="lead">
              Vous n'êtes pas autorisé à accéder à cette page.
            </p>
            <p>
              Seuls les administrateurs peuvent effectuer cette action.
            </p>
            <hr />
            <a routerLink="/voyages" class="btn btn-primary btn-lg">
              Retour à la liste des voyages
            </a>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: `
    .container {
      margin-top: 50px;
    }
    .alert {
      padding: 40px;
      border-radius: 10px;
    }
    h1 {
      font-weight: bold;
      margin-bottom: 20px;
    }
  `,
})
export class ForbiddenComponent {}