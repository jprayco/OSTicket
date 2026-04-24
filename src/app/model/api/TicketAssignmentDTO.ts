import { UserDTO } from "./UserDTO";

export interface TicketAssignmentDTO {
  id: number;
  createdDate: string;
  ticketId: number;
  user: UserDTO;
  owner:number;
}
