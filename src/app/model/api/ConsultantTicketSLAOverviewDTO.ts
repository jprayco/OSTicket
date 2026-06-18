import { from } from "rxjs";
import { UserDTO } from "./UserDTO";

export interface ConsultantTicketSLAOverviewDTO {
  consultant: UserDTO;
  totalTickets:number;
  pending: number;
  passed : number;
  failed : number;
  closed : number;
  resolved : number;
  gradePercentage : number;
  from : Date;
  to : Date
}