import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('clientes')
export class CustomerEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 100 })
  nombre: string;

  @Column({ nullable: true, length: 100 })
  apellido: string;

  @Column({ nullable: true, unique: true, length: 200 })
  email: string;

  @Column({ nullable: true, length: 20 })
  telefono: string;

  @Column({ nullable: true, length: 20 })
  rfc: string;

  @Column({ type: 'jsonb', nullable: true })
  direccion: Record<string, string>;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  creditoDisponible: number;

  @Column({ default: true })
  activo: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
