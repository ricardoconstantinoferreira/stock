import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";

const teste = "";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(3000);
  console.log("Aplicacao rodando em http://localhost:3000");
}

bootstrap();
