import { VerticalConfig, FerreteriaFlags } from '../vertical.types';

export const ferreteriaConfig: VerticalConfig<FerreteriaFlags> = {
  metadata: {
    vertical: 'ferreteria',
    nombre: 'POS Ferretería',
    descripcion: 'Sistema POS especializado en ferreterías y materiales de construcción',
    tema: {
      colorPrimario: '#e65100',
      colorSecundario: '#ffb74d',
      logoUrl: 'assets/img/logos/ferreteria.svg',
    },
    rutas: {
      posVariant: 'pos-3',
      dashboardDefault: 'dashboard/index',
    },
  },
  flags: {
    // Base
    modulo_auth: true,
    modulo_dashboard: true,
    modulo_ventas: true,
    modulo_productos: true,
    modulo_inventario: true,
    modulo_clientes: true,
    modulo_reportes: true,
    modulo_configuracion: true,
    descuentos: true,
    codigos_barras: true,
    multiples_cajas: true,
    pagos_electronicos: true,
    facturacion_electronica: true,

    // Ferretería específicos
    productos_por_unidad: true,
    productos_por_volumen: true,
    sku_tecnico: true,
    categorias_jerarquicas: true,
    fichas_tecnicas: true,
    cotizaciones: true,
    equivalencias_productos: true,
  },
};
