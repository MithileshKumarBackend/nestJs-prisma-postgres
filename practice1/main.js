"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const users_service_1 = require("./users.service");
async function bootstrap() {
    const app = await core_1.NestFactory.createApplicationContext(app_module_1.AppModule);
    const usersService = app.get(users_service_1.UsersService);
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
//# sourceMappingURL=main.js.map