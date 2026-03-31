import { VerticalConfig, ZapatosFlags } from '../vertical.types';

export const zapatosConfig: VerticalConfig<ZapatosFlags> = {
  metadata: {
    vertical: 'zapatos',
    nombre: 'POS Zapatos',
    descripcion: 'Sistema POS para zapaterías y tiendas de calzado',
    tema: {
      colorPrimario: '#4e342e',
      colorSecundario: '#bcaaa4',
      logoUrl: 'assets/img/logos/zapatos.svg',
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

    // Zapatos específicos
    variantes_talla: true,
    variantes_color: true,
    control_inventario_por_modelo: true,
    tallas_numericas: true,
    tallas_europeas: true,
    marcas: true,
    temporadas: true,
  },
};
