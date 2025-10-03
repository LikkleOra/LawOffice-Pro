import type { paths } from './generated';

type Schemas = paths['/backend.json']['get']['responses']['200']['content']['application/json']['entities'];

export type Entity = keyof Schemas;
export type EntityDefinition<T extends Entity> = Schemas[T];
