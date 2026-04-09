// Import NestFactory to bootstrap the application.
import { NestFactory } from '@nestjs/core';

// Import the root application module.
import { AppModule } from './app.module';

// Import ValidationPipe for automatic DTO validation.
import { ValidationPipe } from '@nestjs/common';

// Import path utility for working with file system paths.
import { join } from 'path';

// Import Express static file serving helper.
import * as express from 'express';

// Create an async bootstrap function to start the server.
async function bootstrap() {
  // Create the NestJS application instance.
  const app = await NestFactory.create(AppModule);

  // Enable CORS so the React frontend can call the backend.
  app.enableCors();

  // Enable global validation for all DTOs.
  app.useGlobalPipes(
    new ValidationPipe({
      // Automatically strip unknown fields not in DTOs.
      whitelist: true,

      // Automatically transform incoming data types where possible.
      transform: true,
    }),
  );

  // Serve uploaded files statically from /uploads route.
  app.use('/uploads', express.static(join(process.cwd(), 'uploads')));

  // Start the server on port 3000.
  await app.listen(3000);

  // Log a friendly message in the console.
  console.log('Backend running on http://localhost:3000');
}

// Call the bootstrap function to start the app.
bootstrap();