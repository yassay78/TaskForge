import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { UserTasksService } from './user-tasks.service';
import { CreateUserTaskDto } from './dto/create-user-task.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('user-tasks')
@UseGuards(JwtAuthGuard)
export class UserTasksController {
  constructor(private readonly userTasksService: UserTasksService) {}

  @Post()
  create(@Body() createUserTaskDto: CreateUserTaskDto) {
    return this.userTasksService.create(createUserTaskDto);
  }

  /* On n'a pas besoin du reste pour l'instant
  @Get()
  findAll() {
    return this.userTasksService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userTasksService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUserTaskDto: UpdateUserTaskDto) {
    return this.userTasksService.update(+id, updateUserTaskDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.userTasksService.remove(+id);
  }
  */
}