import {
  ProviderCreateInput,
  ProviderCreatePayload,
} from '@/Application/Provider/Creator/provider-create.payload';

export type ProviderUpdateInput = ProviderCreateInput;

export class ProviderUpdatePayload extends ProviderCreatePayload {}
