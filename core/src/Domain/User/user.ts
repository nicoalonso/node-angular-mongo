const ADMIN_GROUP = 'admin';

export class User {
  constructor(
    public name: string,
    public displayName: string,
    public groups: string[],
  ) {}

  isAdmin(): boolean {
    return this.groups.indexOf(ADMIN_GROUP) !== -1;
  }
}
