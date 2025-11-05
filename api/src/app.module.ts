import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';

import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { TasksModule } from './tasks/tasks.module';
import { StatusModule } from './status/status.module';
import { ProjectsModule } from './projects/projects.module';
import { UserTasksModule } from './user-tasks/user-tasks.module';

import { User } from './users/entities/user.entity';
import { Status } from './status/entities/status.entity';
import { Project } from './projects/entities/project.entity';
import { Task } from './tasks/entities/task.entity';
import { UserTask } from './user-tasks/entities/user-task.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USER'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_DATABASE'),
        
        entities: [User, Status, Project, Task, UserTask], 
        
        synchronize: true,
      }),
    }),
    
    UsersModule,
    AuthModule,
    TasksModule,
    StatusModule,
    ProjectsModule,
    UserTasksModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}