import { NestFactory } from '@nestjs/core';
import { Module } from '@nestjs/common';
import { SwaggerModule } from '@nestjs/swagger';
import { config } from './common/config/swagger.js';
import { ValidationPipe } from '@nestjs/common';

@Module({})
export class AppModule {}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true
  }))

  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('swagger', app, documentFactory,{
    swaggerOptions: {
      persistAuthorization:true
    },
  });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();