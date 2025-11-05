import { 
  Entity, 
  PrimaryGeneratedColumn,  // importation
  Column, 
  CreateDateColumn, 
  UpdateDateColumn,
  Unique
} from 'typeorm';

@Entity({ name: 'Users' }) // Fait le lien avec la table sql
@Unique(['username'])      // Correspond a la contrainte UNIQUE
@Unique(['email'])         // Pareil que au dessus
export class User {

  @PrimaryGeneratedColumn({ name: 'user_id' }) // auto-increment
  user_id: number;

  @Column({ length: 100 })
  username: string;

  @Column({ length: 255 })
  email: string;

  @Column({ name: 'password', length: 255 }) // Correspond à la colonne password
  password_hash?: string; // hash le mot de passe

  @CreateDateColumn({ name: 'created_at' }) // Géré automatiquement
  created_at: Date;

  @UpdateDateColumn({ name: 'updated_at' }) // Pareil
  updated_at: Date;
}