import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {});

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // strips unknown properties
      transform: true, // required for @Type to convert strings to numbers
    }),
  );
  // this for cors enabilng
  app.enableCors({
    origin: 'http://localhost:3000',
    credentials: true, //allow cookies to be sent with requests from the specified origin
  });
  await app.listen(process.env.PORT ?? 5000);
}

await bootstrap();
