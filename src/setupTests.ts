import '@testing-library/jest-dom/vitest';
import { TextEncoder } from 'node:util';
import infoJson from '../info.json';

const originalFetch = global.fetch;
global.fetch = (...args) => {
    if (args[0].toString().includes('/info.json')) {
        return Promise.resolve(new Response(JSON.stringify(infoJson), { status: 200 }));
    } else {
        return originalFetch(...args);
    }
};

global.TextEncoder = TextEncoder;

Object.defineProperty(document, 'fonts', { value: { load: () => Promise.resolve() } });
