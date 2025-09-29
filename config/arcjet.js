import { Arcjet, Shield, DetectBot, TokenBucket } from '@arcjet/node';
import { ARCJET_KEY } from './env.js';

const aj = new Arcjet({
  key: ARCJET_KEY,
  rules: [
    Shield(),
    DetectBot({
      mode: 'LIVE',
      allow: ['SEARCH_ENGINE'],
    }),
    TokenBucket({
      mode: 'LIVE',
      refillRate: 5,
      interval: 10,
      capacity: 10,
    }),
  ],
});

export default aj;