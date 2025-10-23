import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { voyage } from '../model/voyage.model';
import { VoyagesService } from '../service/voyage.service';
import { type } from '../model/type.model';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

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
  constructor(private VoyageService: VoyagesService, private router: Router) {}
  ngOnInit() {
    this.types = this.VoyageService.listetype();
  }
  addvoyage() {
    this.newType = this.VoyageService.consultertype(this.newIdType);
    this.newvoyage.type = this.newType;
    this.VoyageService.ajoutervoyage(this.newvoyage);
    this.router.navigate(['voyages']);
  }
}
