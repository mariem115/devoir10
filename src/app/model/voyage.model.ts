import { type } from './type.model';
export class voyage {
  idvoyage?: number;
  destination?: string;
  prix?: number;
  dateDepart?: Date;
  dateRetour?: Date;
  email?: string;
  type!: type;
}
