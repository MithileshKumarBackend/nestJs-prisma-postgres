import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { UsersService } from "./users.service";

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const usersService = app.get(UsersService);

  const user = await usersService.createUser({ name: 'Mithilesh', email: 'mithilesh@example.com' });
  console.log('Created:', user);

  const allUsers = await usersService.getUsers();
  console.log('All Users:', allUsers);

  const updatedUser = await usersService.updateUser(user.id, { name: 'Mithilesh Kumar' });
  console.log('Updated:', updatedUser);

  const deletedUser = await usersService.deleteUser(user.id);
  console.log('Deleted:', deletedUser);

  await app.close();
}
bootstrap();
