import { VerticalConfig, ComidaFlags } from '../vertical.types';

export const comidaConfig: VerticalConfig<ComidaFlags> = {
  metadata: {
    vertical: 'comida',
    nombre: 'POS Comida',
    descripcion: 'Sistema POS para restaurantes, fondas y negocios de alimentos',
    tema: {
      colorPrimario: '#c62828',
      colorSecundario: '#ef9a9a',
      logoUrl: 'assets/img/logos/comida.svg',
    },
    rutas: {
      posVariant: 'pos-4',
      dashboardDefault: 'dashboard/sales-dashboard',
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
    codigos_barras: false,
    multiples_cajas: true,
    pagos_electronicos: true,
    facturacion_electronica: true,

    // Comida específicos
    productos_tipo_menu: true,
    modificadores_producto: true,
    impresion_ticket_cocina: true,
    mesas_y_areas: true,
    ordenes_para_llevar: true,
    propinas: true,
    comandas: true,
    tiempo_preparacion: true,
  },
};
