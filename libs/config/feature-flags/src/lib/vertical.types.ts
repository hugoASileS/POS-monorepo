/**
 * Tipos de vertical de negocio disponibles en el sistema POS.
 * Cada vertical habilita o deshabilita características específicas.
 */
export type VerticalType =
  | 'farmacia'
  | 'abarrotes'
  | 'ferreteria'
  | 'comida'
  | 'ropa'
  | 'zapatos';

/**
 * Feature flags base — presentes en todas las verticales.
 */
export interface BaseFeatureFlags {
  // Módulos del POS
  modulo_auth: boolean;
  modulo_dashboard: boolean;
  modulo_ventas: boolean;
  modulo_productos: boolean;
  modulo_inventario: boolean;
  modulo_clientes: boolean;
  modulo_reportes: boolean;
  modulo_configuracion: boolean;

  // Funcionalidades generales
  descuentos: boolean;
  codigos_barras: boolean;
  multiples_cajas: boolean;
  pagos_electronicos: boolean;
  facturacion_electronica: boolean;
}

/**
 * Flags específicos para Farmacia.
 */
export interface FarmaciaFlags extends BaseFeatureFlags {
  control_caducidad: boolean;
  control_lote: boolean;
  gestion_proveedores_farmacia: boolean;
  alertas_vencimiento: boolean;
  busqueda_rapida_medicamento: boolean;
  recetas_medicas: boolean;
  principio_activo: boolean;
  clasificacion_iva_medicamentos: boolean;
}

/**
 * Flags específicos para Abarrotes / Tienda General.
 */
export interface AbarrotesFlags extends BaseFeatureFlags {
  productos_simples: boolean;
  categorias_basicas: boolean;
  control_peso: boolean;
  productos_granel: boolean;
  mayoreo_menudeo: boolean;
}

/**
 * Flags específicos para Ferretería.
 */
export interface FerreteriaFlags extends BaseFeatureFlags {
  productos_por_unidad: boolean;
  productos_por_volumen: boolean;
  sku_tecnico: boolean;
  categorias_jerarquicas: boolean;
  fichas_tecnicas: boolean;
  cotizaciones: boolean;
  equivalencias_productos: boolean;
}

/**
 * Flags específicos para Venta de Comida.
 */
export interface ComidaFlags extends BaseFeatureFlags {
  productos_tipo_menu: boolean;
  modificadores_producto: boolean;
  impresion_ticket_cocina: boolean;
  mesas_y_areas: boolean;
  ordenes_para_llevar: boolean;
  propinas: boolean;
  comandas: boolean;
  tiempo_preparacion: boolean;
}

/**
 * Flags específicos para Venta de Ropa.
 */
export interface RopaFlags extends BaseFeatureFlags {
  variantes_talla: boolean;
  variantes_color: boolean;
  temporadas: boolean;
  colecciones: boolean;
  fotos_producto: boolean;
  combinacion_talla_color: boolean;
}

/**
 * Flags específicos para Venta de Zapatos.
 */
export interface ZapatosFlags extends BaseFeatureFlags {
  variantes_talla: boolean;
  variantes_color: boolean;
  control_inventario_por_modelo: boolean;
  tallas_numericas: boolean;
  tallas_europeas: boolean;
  marcas: boolean;
  temporadas: boolean;
}

/**
 * Mapa unificado de flags por vertical.
 */
export type VerticalFlags = {
  farmacia: FarmaciaFlags;
  abarrotes: AbarrotesFlags;
  ferreteria: FerreteriaFlags;
  comida: ComidaFlags;
  ropa: RopaFlags;
  zapatos: ZapatosFlags;
};

/**
 * Metadata de la vertical para personalización de UI.
 */
export interface VerticalMetadata {
  vertical: VerticalType;
  nombre: string;
  descripcion: string;
  tema: {
    colorPrimario: string;
    colorSecundario: string;
    logoUrl: string;
  };
  rutas: {
    posVariant: 'pos' | 'pos-2' | 'pos-3' | 'pos-4' | 'pos-5';
    dashboardDefault: string;
  };
}

/**
 * Configuración completa de una vertical.
 */
export interface VerticalConfig<T extends BaseFeatureFlags = BaseFeatureFlags> {
  metadata: VerticalMetadata;
  flags: T;
}
