export interface Cliente {
  id: string;
  nombre: string;
  apellido?: string;
  email?: string;
  telefono?: string;
  rfc?: string;
  direccion?: Direccion;
  creditoDisponible: number;
  activo: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Direccion {
  calle: string;
  numeroExterior: string;
  numeroInterior?: string;
  colonia: string;
  municipio: string;
  estado: string;
  codigoPostal: string;
  pais: string;
}
