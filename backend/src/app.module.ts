import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './user/user.module';
import { User } from './user/entities/user.entity';
import { AnnouncementModule } from './announcement/announcement.module';
import { Announcement } from './announcement/entities/announcement.entity';
import { Category } from './category/entities/category.entity';
import { CategoryModule } from './category/category.module';
import { CategorySeeder } from './seeders/category.seeder';

@Module({
  imports: [AuthModule,
    TypeOrmModule.forRoot({
      type: 'mysql',
      port: Number(process.env.DB_PORT),
      host: process.env.DB_HOST,
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      entities: [User, Announcement, Category],
      synchronize: true,
      extra: {
        allowPublicKeyRetrieval: true
      }
    }),

    
    UserModule,
    AnnouncementModule,
    CategoryModule,
    
    TypeOrmModule.forFeature([Category]),
  ],
  controllers: [AppController],
  providers: [AppService, CategorySeeder],
})
export class AppModule {}
