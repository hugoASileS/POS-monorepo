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

export enum EstadoProducto {
  ACTIVO = 'activo',
  INACTIVO = 'inactivo',
  AGOTADO = 'agotado',
}

@Entity('categorias')
export class CategoriaEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 100 })
  nombre: string;

  @Column({ nullable: true })
  descripcion: string;

  @Column({ nullable: true })
  categoriaPadreId: string;

  @ManyToOne(() => CategoriaEntity, { nullable: true })
  @JoinColumn({ name: 'categoriaPadreId' })
  categoriaPadre: CategoriaEntity;

  @Column({ default: true })
  activo: boolean;
}

@Entity('productos')
export class ProductEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 200 })
  nombre: string;

  @Column({ nullable: true, type: 'text' })
  descripcion: string;

  @Column({ unique: true, length: 100 })
  sku: string;

  @Column({ nullable: true, length: 50 })
  codigoBarras: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  precio: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  costo: number;

  @Column({ type: 'int', default: 0 })
  stock: number;

  @Column({ type: 'int', default: 5 })
  stockMinimo: number;

  @Column()
  categoriaId: string;

  @ManyToOne(() => CategoriaEntity)
  @JoinColumn({ name: 'categoriaId' })
  categoria: CategoriaEntity;

  @Column({ nullable: true })
  imagenUrl: string;

  @Column({
    type: 'enum',
    enum: EstadoProducto,
    default: EstadoProducto.ACTIVO,
  })
  estado: EstadoProducto;

  /**
   * Metadata extensible por vertical (JSON).
   * Farmacia: { lote, fechaCaducidad, principioActivo }
   * Ropa: { temporada, coleccion }
   * Comida: { tiempoPreparacion }
   */
  @Column({ type: 'jsonb', nullable: true, default: {} })
  metadata: Record<string, unknown>;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

@Entity('variantes_producto')
export class VarianteProductoEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  productoId: string;

  @ManyToOne(() => ProductEntity)
  @JoinColumn({ name: 'productoId' })
  producto: ProductEntity;

  @Column({ type: 'jsonb' })
  atributos: Record<string, string>; // { talla: 'M', color: 'Rojo' }

  @Column({ unique: true, length: 100 })
  sku: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  precio: number;

  @Column({ type: 'int', default: 0 })
  stock: number;
}
