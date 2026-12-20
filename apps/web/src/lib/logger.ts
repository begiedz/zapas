import log from 'loglevel';

log.setLevel(process.env.NODE_ENV === 'production' ? 'warn' : 'debug', false);

export const logger = log;
