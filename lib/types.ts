export type User = {
  id: string;
  username: string;
  email: string;
  passwordHash: string;
  createdAt: string;
};

export type Ping = {
  id: string;
  userId: string;
  latitude: number;
  longitude: number;
  parentId: string | null;
  createdAt: string;
};

export type SessionPayload = {
  userId: string;
  email: string;
  username: string;
};
