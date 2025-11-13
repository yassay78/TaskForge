// Corecctif pour les anciennes version de node
import * as crypto from 'crypto';
import { v4 as uuidv4 } from 'uuid';

// Rend le module crypto global si il ne l'est pas
if (typeof global.crypto !== 'object') {
  (global as any).crypto = crypto;
}
// Ajoute randomuuid si il existe pas
if (typeof global.crypto.randomUUID !== 'function') {
  (global.crypto as any).randomUUID = uuidv4;
}

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.enableCors(); 
  
  await app.listen(3000); // Il attend sur le port 3000 
}
bootstrap();