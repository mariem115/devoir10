import { Component, OnInit } from '@angular/core';
import { voyage } from '../model/voyage.model';
import { VoyagesService } from '../service/voyage.service';
import { CommonModule } from '@angular/common';
import { type } from '../model/type.model';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-recherche-par-type',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './recherche-par-type.html',
  styleUrls: ['./recherche-par-type.css'],
})
export class RechercheParType implements OnInit {
  voyages!: voyage[];
  types!: type[];
  IdType!: number;

  constructor(private voyagesService: VoyagesService, public authService: AuthService) {}

  ngOnInit(): void {
    this.types = this.voyagesService.listetype();
    this.voyages = [];
  }

  onChange() {
    console.log('IdType selected:', this.IdType);
    this.voyages = this.voyagesService.rechercherParType(Number(this.IdType));
  }

  supprimervoyage(v: voyage) {
    // Check if user is admin
    if (!this.authService.isloggedIn) {
      alert('Vous devez être connecté pour supprimer un voyage.');
      return;
    }

    if (!this.authService.isAdmin()) {
      alert('Accès refusé! Seuls les administrateurs peuvent supprimer des voyages.');
      return;
    }

    let conf = confirm('Etes-vous sûr ?');
    if (conf) {
      this.voyagesService.supprimervoyage(v);
      this.voyages = this.voyagesService.rechercherParType(this.IdType);
    }
  }
}
