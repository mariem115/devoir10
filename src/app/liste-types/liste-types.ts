import { Component, OnInit } from '@angular/core';
import { type } from '../model/type.model';
import { VoyagesService } from '../service/voyage.service';
import { UpdateType } from '../update-type/update-type';

@Component({
  selector: 'app-liste-types',
  imports: [UpdateType],
  templateUrl: './liste-types.html',
  styles: ``,
})
export class ListeTypes implements OnInit {
  types!: type[];
  updatedType: type = { idType: 0, nomType: '' };
  ajout: boolean = true;

  constructor(private voyageService: VoyagesService) {}

  ngOnInit(): void {
    this.chargerTypes();
  }

  chargerTypes() {
    this.types = this.voyageService.listetype();
  }

  typeUpdated(t: type) {
    if (this.ajout) {
      this.voyageService.ajouterType(t);
    } else {
      this.voyageService.updateType(t);
    }
    this.chargerTypes();
    this.updatedType = { idType: 0, nomType: '' };
    this.ajout = true;
  }

  updateTyp(cat: type) {
    this.updatedType = cat;
    this.ajout = false;
  }
}
