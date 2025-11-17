import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VoyagesService } from '../service/voyage.service';
import { RouterLink } from '@angular/router';
import { voyage } from '../model/voyage.model';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-voyages',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './voyages.html',
  styleUrls: ['./voyages.css'],
})
export class VoyagesComponent implements OnInit {
  voyages: voyage[];

  constructor(private VoyageService: VoyagesService, public authService: AuthService) {
    this.voyages = VoyageService.listevoyage();
  }

  ngOnInit(): void {}

  supprimervoyage(v: voyage) {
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
    if (conf) this.VoyageService.supprimervoyage(v);
  }
}
