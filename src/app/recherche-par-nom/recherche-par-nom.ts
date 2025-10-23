import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { voyage } from '../model/voyage.model';
import { VoyagesService } from '../service/voyage.service';
import { SearchFilterPipe } from '../search-filter-pipe';

@Component({
  selector: 'app-recherche-par-nom',
  imports: [CommonModule, FormsModule, SearchFilterPipe],
  templateUrl: './recherche-par-nom.html',
  styleUrls: ['./recherche-par-nom.css'],
})
export class RechercheParNom implements OnInit {
  nomvoyage!: string;
  allvoyages!: voyage[];
  voyages: voyage[] = [];
  searchTerm: string = '';
  IdType!: number;

  constructor(private voyagesService: VoyagesService) {}
  ngOnInit(): void {
    this.voyagesService.listevoyage().subscribe((voyages) => {
      console.log(voyages);
      this.allvoyages = voyages;
      this.voyages = voyages;
    });
  }

  onKeyUp(filterText: string) {
    this.voyages = this.allvoyages.filter((item) =>
      item.nomvoyage.toLowerCase().includes(filterText)
    );
  }
}
