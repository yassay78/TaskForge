import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    // import service utilisateur
    private usersService: UsersService,
    // import JWT
    private jwtService: JwtService,
  ) {}

  // validation de mdp
  async validateUser(username: string, pass: string): Promise<any> {
    // trouver l'utilisateur dans la DB
    const user = await this.usersService.findOneByUsername(username);

    // verifie si l'utilisateur existe ET si le mdp est bon
if (user && user.password_hash && (await bcrypt.compare(pass, user.password_hash))) {
      // si c'est bon, on retire le hash avant de renvoyer l'objet
      const { password_hash, ...result } = user;
      return result; // renvoie l'utilisateur (sans son mdp)
    }
    
    // Si l'utilisateur n'existe pas ou le mdp est faux
    return null;
  }

  // creation du token jwt
  async login(user: any) {
    // payload = les infos qu'on stocke dans le token
    const payload = { username: user.username, sub: user.user_id };
    
    return {
      // on utilise le jwtService pour signer/crée le token
      access_token: this.jwtService.sign(payload),
    };
  }
}