import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { voyage } from '../model/voyage.model';
import { VoyagesService } from '../service/voyage.service';
import { RouterLink } from '@angular/router';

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

  constructor(private voyagesService: VoyagesService) {}

  ngOnInit(): void {
    this.destinations = this.voyagesService.listeDestinations();
    this.voyages = [];
  }

  onChange() {
    console.log('Destination selected:', this.selectedDestination);
    this.voyages = this.voyagesService.rechercherParDestination(this.selectedDestination);
  }

  supprimervoyage(v: voyage) {
    let conf = confirm('Etes-vous sûr ?');
    if (conf) {
      this.voyagesService.supprimervoyage(v);
      this.voyages = this.voyagesService.rechercherParDestination(this.selectedDestination);
    }
  }
}
