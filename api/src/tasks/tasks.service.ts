import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './entities/task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { FilterTaskDto } from './dto/filter-task.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private tasksRepository: Repository<Task>,
  ) {}

  async create(createTaskDto: CreateTaskDto): Promise<Task> {
    const newTask = this.tasksRepository.create(createTaskDto);
    return this.tasksRepository.save(newTask);
  }

  async findAll(query: FilterTaskDto): Promise<Task[]> {
    const { status_id, project_id, priority, user_id } = query;

    const queryBuilder = this.tasksRepository.createQueryBuilder('task');

    queryBuilder
      .leftJoinAndSelect('task.status', 'status')
      .leftJoinAndSelect('task.project', 'project');


    if (status_id) {
      queryBuilder.andWhere('task.status_id = :status_id', { status_id: +status_id });
    }

    if (project_id) {
      queryBuilder.andWhere('task.project_id = :project_id', { project_id: +project_id });
    }

    if (priority) {
      queryBuilder.andWhere('task.priority = :priority', { priority });
    }

    if (user_id) {
      queryBuilder
        .innerJoin('task.user_tasks', 'userTask')
        .andWhere('userTask.user_id = :user_id', { user_id: +user_id });
    }

    return queryBuilder.getMany();
  }

  async update(id: number, updateTaskDto: UpdateTaskDto): Promise<Task> {
    const task = await this.tasksRepository.findOneBy({ task_id: id });

    if (!task) {
      throw new NotFoundException(`Tâche avec l'ID ${id} non trouvée`);
    }

    Object.assign(task, updateTaskDto);

    return this.tasksRepository.save(task);
  }
}