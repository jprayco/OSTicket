import { CommentAttachmentDTO } from "./CommentAttachmentDTO";
import { CommentNoteDTO } from "./CommentNoteDTO";
import { UserDTO } from "./UserDTO";

export interface CommentDTO {
  id: number;
  attachments: CommentAttachmentDTO[];
  comment: string;
  commentNote: CommentNoteDTO;
  commentType: string;
  createdBy: UserDTO;
  createdDate: string;
  ticketId: number;
}
