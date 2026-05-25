import { User } from "@prisma/client";

export type userResponse = {
  username: string;
  name: string;
  token?: string;
};

export type CreateUserRequest = {
  username: string;
  password: string;
  name: string;
};

export type LoginUserRequest = {
  username: string;
  password: string;
};

export type updateUserRequest = {
  name?: string;
  password?: string;
};

export function toUserResponse(user: User): userResponse {
    return {
      name: user.name,
      username: user.username
    }
}