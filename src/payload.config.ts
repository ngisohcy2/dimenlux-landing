import { mongooseAdapter } from '@payloadcms/db-mongodb';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import path from 'path';
import { buildConfig } from 'payload';
import { fileURLToPath } from 'url';
import { Media } from './collections/Media';
import { Products } from './collections/Products';
import { Users } from './collections/Users';

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: 'users',
    meta: {
      titleSuffix: '— Dimenlux Admin',
    },
  },
  collections: [Users, Media, Products],
  editor: lexicalEditor({}),
  secret: (() => {
    const s = process.env.PAYLOAD_SECRET;
    if (!s) throw new Error('PAYLOAD_SECRET environment variable is required');
    return s;
  })(),
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URI || 'mongodb://localhost:27017/dimenlux',
  }),
  upload: {
    limits: {
      fileSize: 10_000_000,
    },
  },
});
