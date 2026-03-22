import { DomainRoute } from '@/Domain/Bus/domain-route';

export abstract class DomainEvent {
  protected constructor(
    public action: string,
    public type: string,
    public route: DomainRoute = DomainRoute.None,
  ) {}

  changeRoute(route: DomainRoute): void {
    this.route = route;
  }
}
