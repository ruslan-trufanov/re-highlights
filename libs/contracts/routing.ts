// Команда = "<service>.<action>[.v2]"
export const cmd = (service: string, action: string, v?: number) =>
  v ? `${service}.${action}.v${v}` : `${service}.${action}`;

// Событие = "<service>.<noun>.<verb>[.v2]"
export const evt = (service: string, noun: string, verb: string, v?: number) =>
  v ? `${service}.${noun}.${verb}.v${v}` : `${service}.${noun}.${verb}`;
