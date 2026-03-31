import { VerticalConfig, AbarrotesFlags } from '../vertical.types';

export const abarrotesConfig: VerticalConfig<AbarrotesFlags> = {
  metadata: {
    vertical: 'abarrotes',
    nombre: 'POS Abarrotes',
    descripcion: 'Sistema POS para tiendas de abarrotes y tiendas generales',
    tema: {
      colorPrimario: '#1565c0',
      colorSecundario: '#90caf9',
      logoUrl: 'assets/img/logos/abarrotes.svg',
    },
    rutas: {
      posVariant: 'pos',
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

    // Abarrotes específicos
    productos_simples: true,
    categorias_basicas: true,
    control_peso: true,
    productos_granel: true,
    mayoreo_menudeo: true,
  },
};
