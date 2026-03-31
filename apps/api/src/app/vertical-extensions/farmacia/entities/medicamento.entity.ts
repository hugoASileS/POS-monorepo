import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity('farmacia_medicamentos')
export class MedicamentoEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  // Referencia al producto base
  @Column()
  @Index()
  productoId: string;

  @Column({ length: 50 })
  @Index()
  lote: string;

  @Column({ type: 'date' })
  @Index()
  fechaCaducidad: Date;

  @Column({ nullable: true, length: 200 })
  principioActivo: string;

  @Column({ nullable: true, length: 200 })
  laboratorio: string;

  @Column({ nullable: true, length: 100 })
  presentacion: string;

  @Column({ nullable: true })
  requiereReceta: boolean;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  precioPublico: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
