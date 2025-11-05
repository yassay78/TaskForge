import { Strategy } from 'passport-local';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private authService: AuthService) {
    // Cherche "username" dans le body de la requete
    super({ usernameField: 'username' });
  }
  async validate(username: string, password: string): Promise<any> {

    const user = await this.authService.validateUser(username, password);

    // Si le service = "null", on lance une erreur
    if (!user) {
      throw new UnauthorizedException('Identifiants incorrects');
    }

    // Si c'est bon, on renvoie l'utilisateur
    return user;
  }
}