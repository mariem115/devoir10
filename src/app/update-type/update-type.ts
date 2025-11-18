import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { type } from '../model/type.model';
import { VoyagesService } from '../service/voyage.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-update-type',
  imports: [FormsModule],
  templateUrl: './update-type.html',
  styles: ``,
})
export class UpdateType implements OnInit {
  @Input() type!: type;
  @Input() ajout!: boolean;
  @Output() typeUpdated = new EventEmitter<type>();

  constructor(private voyageService: VoyagesService) {}

  ngOnInit(): void {
    console.log('ngOnInit du composant UpdateCategorie', this.type);
  }

  saveType() {
    this.typeUpdated.emit(this.type);
  }
}
