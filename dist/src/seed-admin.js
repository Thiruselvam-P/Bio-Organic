"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const users_service_1 = require("./users/users.service");
async function bootstrap() {
    const app = await core_1.NestFactory.createApplicationContext(app_module_1.AppModule);
    const usersService = app.get(users_service_1.UsersService);
    const adminEmail = 'admin@mjfresh.com';
    const existingAdmin = await usersService.findByEmail(adminEmail);
    if (!existingAdmin) {
        console.log('Creating admin user...');
        await usersService.create({
            name: 'Admin',
            email: adminEmail,
            password: 'adminpassword123',
            phone: '1234567890',
            role: 'ADMIN'
        });
        console.log('Admin user created successfully.');
    }
    else {
        console.log('Admin user already exists.');
    }
    await app.close();
}
bootstrap();
//# sourceMappingURL=seed-admin.js.map