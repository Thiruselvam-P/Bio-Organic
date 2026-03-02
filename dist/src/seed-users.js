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
            name: 'Admin User',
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
    const userEmail = 'user@mjfresh.com';
    const existingUser = await usersService.findByEmail(userEmail);
    if (!existingUser) {
        console.log('Creating regular user...');
        await usersService.create({
            name: 'Regular User',
            email: userEmail,
            password: 'userpassword123',
            phone: '9876543210',
            role: 'USER'
        });
        console.log('Regular user created successfully.');
    }
    else {
        console.log('Regular user already exists.');
    }
    await app.close();
}
bootstrap();
//# sourceMappingURL=seed-users.js.map