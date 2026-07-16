export interface UserDTO {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  name: string;
  username: string;
  enabled: boolean;
  groups: {
    id:string;
    name:string;
  }[]
  clientRoles:string[]
}
