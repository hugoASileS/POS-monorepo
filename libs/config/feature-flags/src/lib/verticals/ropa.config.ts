import { VerticalConfig, RopaFlags } from '../vertical.types';

export const ropaConfig: VerticalConfig<RopaFlags> = {
  metadata: {
    vertical: 'ropa',
    nombre: 'POS Ropa',
    descripcion: 'Sistema POS para boutiques y tiendas de ropa',
    tema: {
      colorPrimario: '#6a1b9a',
      colorSecundario: '#ce93d8',
      logoUrl: 'assets/img/logos/ropa.svg',
    },
    rutas: {
      posVariant: 'pos-5',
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
    multiples_cajas: false,
    pagos_electronicos: true,
    facturacion_electronica: true,

    // Ropa específicos
    variantes_talla: true,
    variantes_color: true,
    temporadas: true,
    colecciones: true,
    fotos_producto: true,
    combinacion_talla_color: true,
  },
};
