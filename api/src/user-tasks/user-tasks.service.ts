import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserTask } from './entities/user-task.entity';
import { CreateUserTaskDto } from './dto/create-user-task.dto';

@Injectable()
export class UserTasksService {
  constructor(
    @InjectRepository(UserTask)
    private userTasksRepository: Repository<UserTask>,
  ) {}

  async create(createUserTaskDto: CreateUserTaskDto): Promise<UserTask> {
    const newUserTask = this.userTasksRepository.create(createUserTaskDto);
    
    try {
      return await this.userTasksRepository.save(newUserTask);
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        throw new ConflictException('Cet utilisateur est déjà assigné à cette tâche');
      }
      throw error;
    }
  }
}