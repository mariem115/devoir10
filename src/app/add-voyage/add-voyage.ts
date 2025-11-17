import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { voyage } from '../model/voyage.model';
import { VoyagesService } from '../service/voyage.service';
import { type } from '../model/type.model';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-add-voyage',
  imports: [FormsModule, CommonModule],
  templateUrl: './add-voyage.html',
})
export class AddVoyage implements OnInit {
  newvoyage = new voyage();
  message!: string;
  types!: type[];
  newIdType!: number;
  newType!: type;

  constructor(
    private VoyageService: VoyagesService,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit() {
    // Check if user is logged in and is admin
    if (!this.authService.isloggedIn) {
      alert('Vous devez être connecté pour accéder à cette page.');
      this.router.navigate(['/login']);
      return;
    }

    if (!this.authService.isAdmin()) {
      alert('Accès refusé! Seuls les administrateurs peuvent ajouter des voyages.');
      this.router.navigate(['/voyages']);
      return;
    }

    this.types = this.VoyageService.listetype();
  }

  addvoyage() {
    // Double check before adding
    if (!this.authService.isloggedIn || !this.authService.isAdmin()) {
      alert('Accès refusé! Seuls les administrateurs peuvent ajouter des voyages.');
      this.router.navigate(['/voyages']);
      return;
    }

    this.newType = this.VoyageService.consultertype(this.newIdType);
    this.newvoyage.type = this.newType;
    this.VoyageService.ajoutervoyage(this.newvoyage);
    this.router.navigate(['voyages']);
  }
}
