import { createServer } from 'node:http';
import gateway from '../.vercel/output/functions/library.func/serve.cjs';

const port = Number(process.env.PORT || 4173);
const passcode = process.env.DOT_MOTION_PASSCODE || 'dot-motion-local';
createServer(gateway.makeGateway({ passcode, secure: false })).listen(port, '127.0.0.1', () => {
  console.log(`Dot Motion Lab · http://localhost:${port}`);
});
