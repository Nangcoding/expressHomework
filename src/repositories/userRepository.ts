import db from "../config/db";

export interface User {
  id: number;
  name: string;
  email: string;
  created_at: string;
}

export interface CreateUserInput {
  name: string;
  email: string;
}

export interface UpdateUserInput {
  name?: string;
  email?: string;
}

const getAllUsersStatement = db.prepare(`
  SELECT id, name, email, created_at
  FROM users
  ORDER BY id DESC
`);

const getUserByIdStatement = db.prepare(`
  SELECT id, name, email, created_at
  FROM users
  WHERE id = ?
`);

const createUserStatement = db.prepare(`
  INSERT INTO users (name, email)
  VALUES (?, ?)
`);

const updateUserStatement = db.prepare(`
  UPDATE users
  SET name = ?, email = ?
  WHERE id = ?
`);

const deleteUserStatement = db.prepare(`
  DELETE FROM users
  WHERE id = ?
`);

export const getAllUsers = (): User[] => {
  return getAllUsersStatement.all() as User[];
};

export const getUserById = (id: number): User | undefined => {
  return getUserByIdStatement.get(id) as User | undefined;
};

export const createUser = (input: CreateUserInput): User => {
  const result = createUserStatement.run(input.name, input.email);
  return getUserById(Number(result.lastInsertRowid)) as User;
};

export const updateUser = (
  id: number,
  input: UpdateUserInput
): User | null => {
  const currentUser = getUserById(id);

  if (!currentUser) {
    return null;
  }

  const nextName = input.name ?? currentUser.name;
  const nextEmail = input.email ?? currentUser.email;

  updateUserStatement.run(nextName, nextEmail, id);

  return getUserById(id) as User;
};

export const deleteUser = (id: number): User | null => {
  const currentUser = getUserById(id);

  if (!currentUser) {
    return null;
  }

  deleteUserStatement.run(id);

  return currentUser;
};
