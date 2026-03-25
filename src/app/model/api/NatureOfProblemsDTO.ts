import { CategoryDTO } from "./CategoryDTO";

export interface NatureOfProblemsDTO {
  id: number;
  category: CategoryDTO
  name: string;
  priority: string;
}
