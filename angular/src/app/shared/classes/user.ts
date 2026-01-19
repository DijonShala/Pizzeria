export class User {
  id!: number;
  username!: string;
  role!: 'admin' | 'basic';
  password?: string;

  constructor(data?: Partial<User>) {
    Object.assign(this, data);
  }
}
