import { AttachmentDTO } from "./AttachmentDTO";
import { CategoryDTO } from "./CategoryDTO";
import { ClassificationDTO } from "./ClassificationDTO";
import { CompanyDTO } from "./CompanyDTO";
import { NatureOfProblemsDTO } from "./NatureOfProblemsDTO";
import { TicketAssignmentDTO } from "./TicketAssignmentDTO";
import { TicketSlaDTO } from "./TicketSlaDTO";
import { UserDTO } from "./UserDTO";

export interface TicketResponseDTO {
  id: number;
  ticketCode: string;
  title: string;
  description: string;
  status: string;
  createdDate: string;
  createdBy: UserDTO;
  company: CompanyDTO;
  category: CategoryDTO;
  natureOfProblems: NatureOfProblemsDTO;
  classification: ClassificationDTO;
  attachments: AttachmentDTO[];
  assignedTo: TicketAssignmentDTO[];
  sla: TicketSlaDTO;
}