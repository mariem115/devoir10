import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { voyage } from '../model/voyage.model';
import { VoyagesService } from '../service/voyage.service';
import { RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-recherche-par-nom',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './recherche-par-nom.html',
  styleUrls: ['./recherche-par-nom.css'],
})
export class RechercheParNom implements OnInit {
  voyages!: voyage[];
  destinations!: string[];
  selectedDestination!: string;

  constructor(private voyagesService: VoyagesService, public authService: AuthService) {}

  ngOnInit(): void {
    this.destinations = this.voyagesService.listeDestinations();
    this.voyages = [];

    // Debug log
    console.log('User logged in:', this.authService.isloggedIn);
    console.log('Is admin:', this.authService.isAdmin());
    console.log('Current user:', this.authService.getCurrentUser());
  }

  onChange() {
    console.log('Destination selected:', this.selectedDestination);
    this.voyages = this.voyagesService.rechercherParDestination(this.selectedDestination);
  }

  supprimervoyage(v: voyage) {
    console.log('Delete attempt - Logged in:', this.authService.isloggedIn);
    console.log('Delete attempt - Is admin:', this.authService.isAdmin());

    // Check if user is logged in
    if (!this.authService.isloggedIn) {
      alert('Vous devez être connecté pour supprimer un voyage.');
      return;
    }

    // Check if user is admin
    if (!this.authService.isAdmin()) {
      alert('Accès refusé! Seuls les administrateurs peuvent supprimer des voyages.');
      return;
    }

    let conf = confirm('Etes-vous sûr ?');
    if (conf) {
      this.voyagesService.supprimervoyage(v);
      this.voyages = this.voyagesService.rechercherParDestination(this.selectedDestination);
    }
  }
}
