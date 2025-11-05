import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {

  constructor(
    // Injecter le repo pour pouvoir l'utiliser
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<User> {

    // Hacher le mot de passe
    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(createUserDto.password, salt);

    const newUser = this.usersRepository.create({
      username: createUserDto.username,
      email: createUserDto.email,
      password_hash: hashedPassword,
    });

    // Essayer de sauvegarder en base
    try {
      const savedUser = await this.usersRepository.save(newUser);

      // Ne jms renvoyer le mot de passe, même haché
      delete savedUser.password_hash; 
      return savedUser;

    } catch (error) {
      // Gére l'erreur si l'email ou username existe deja
      if (error.code === 'ER_DUP_ENTRY') {
        throw new ConflictException('Email ou nom d\'utilisateur déjà utilisé');
      }
      throw error;
    }
  }

  // Trouve un utilisateur par son nom (pour la connexion)
  async findOneByUsername(username: string): Promise<User | null> {
    return this.usersRepository.findOne({ 
      where: { username },
      select: ['user_id', 'username', 'email', 'password_hash', 'created_at', 'updated_at'],
    });
  }
  
}