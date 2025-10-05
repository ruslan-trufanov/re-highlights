import { ServiceNames } from './service-names';

export const ServiceQueues = {
  [ServiceNames.AUTH]: 'auth_queue',
  [ServiceNames.HIGHLIGHTS]: 'highlights_queue',
  [ServiceNames.VOCABULARY]: 'vocabulary_queue',
} as const;
