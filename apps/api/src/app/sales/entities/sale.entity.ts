import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { UserEntity } from '../../auth/entities/user.entity';

export enum EstadoVenta {
  PENDIENTE = 'pendiente',
  COMPLETADA = 'completada',
  CANCELADA = 'cancelada',
  DEVOLUCION = 'devolucion',
}

export enum MetodoPago {
  EFECTIVO = 'efectivo',
  TARJETA_CREDITO = 'tarjeta_credito',
  TARJETA_DEBITO = 'tarjeta_debito',
  TRANSFERENCIA = 'transferencia',
  OTRO = 'otro',
}

@Entity('lineas_venta')
export class LineaVentaEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  ventaId: string;

  @Column()
  productoId: string;

  @Column({ nullable: true })
  varianteId: string;

  @Column({ type: 'int' })
  cantidad: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  precioUnitario: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  descuento: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  subtotal: number;

  // Metadata extensible (modificadores en comida, lote en farmacia, etc.)
  @Column({ type: 'jsonb', nullable: true, default: {} })
  metadata: Record<string, unknown>;
}

@Entity('ventas')
export class SaleEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true, length: 20 })
  folio: string;

  @Column({ nullable: true })
  clienteId: string;

  @Column()
  cajeroId: string;

  @ManyToOne(() => UserEntity)
  @JoinColumn({ name: 'cajeroId' })
  cajero: UserEntity;

  @OneToMany(() => LineaVentaEntity, (l) => l.ventaId, { cascade: true })
  lineas: LineaVentaEntity[];

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  subtotal: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  descuento: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  impuestos: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  total: number;

  @Column({ type: 'enum', enum: MetodoPago, default: MetodoPago.EFECTIVO })
  metodoPago: MetodoPago;

  @Column({
    type: 'enum',
    enum: EstadoVenta,
    default: EstadoVenta.PENDIENTE,
  })
  estado: EstadoVenta;

  @Column({ nullable: true, type: 'text' })
  notas: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
