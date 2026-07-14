export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  password: string;
  role: string;
}

export interface UserDto {
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  password?: string;
  role: string;
}
