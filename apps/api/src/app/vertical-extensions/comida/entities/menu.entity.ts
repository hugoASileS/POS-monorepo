import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';

@Entity('comida_grupos_modificadores')
export class GrupoModificadorEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 100 })
  nombre: string; // "Extras", "Sin ingrediente", "Cocción"

  @Column({ default: false })
  requerido: boolean;

  @Column({ default: 1 })
  minimoSeleccion: number;

  @Column({ default: 1 })
  maximoSeleccion: number;

  @OneToMany(() => ModificadorEntity, (m) => m.grupo, { cascade: true })
  modificadores: ModificadorEntity[];
}

@Entity('comida_modificadores')
export class ModificadorEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  grupoId: string;

  @ManyToOne(() => GrupoModificadorEntity, (g) => g.modificadores)
  @JoinColumn({ name: 'grupoId' })
  grupo: GrupoModificadorEntity;

  @Column({ length: 100 })
  nombre: string; // "Sin cebolla", "Extra queso"

  @Column({ type: 'decimal', precision: 8, scale: 2, default: 0 })
  precio: number;
}

@Entity('comida_mesas')
export class MesaEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 50 })
  nombre: string;

  @Column({ length: 100 })
  area: string; // "Terraza", "Interior", "Bar"

  @Column({ default: 4 })
  capacidad: number;

  @Column({ default: false })
  ocupada: boolean;
}
