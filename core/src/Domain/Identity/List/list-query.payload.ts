export interface ListQueryPayload {
  id?: string;
  createdBy?: string;
  fromCreatedAt?: string;
  toCreatedAt?: string;
  updatedBy?: string;
  fromUpdatedAt?: string;
  toUpdatedAt?: string;
  page?: string;
  limit?: string;
  sort?: string;
}
