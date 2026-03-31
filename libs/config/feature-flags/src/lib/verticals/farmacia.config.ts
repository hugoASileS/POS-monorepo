import { VerticalConfig, FarmaciaFlags } from '../vertical.types';

export const farmaciaConfig: VerticalConfig<FarmaciaFlags> = {
  metadata: {
    vertical: 'farmacia',
    nombre: 'POS Farmacia',
    descripcion: 'Sistema POS especializado en farmacias y boticas',
    tema: {
      colorPrimario: '#2e7d32',
      colorSecundario: '#81c784',
      logoUrl: 'assets/img/logos/farmacia.svg',
    },
    rutas: {
      posVariant: 'pos-2',
      dashboardDefault: 'dashboard/farmacia',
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

    // Farmacia específicos
    control_caducidad: true,
    control_lote: true,
    gestion_proveedores_farmacia: true,
    alertas_vencimiento: true,
    busqueda_rapida_medicamento: true,
    recetas_medicas: true,
    principio_activo: true,
    clasificacion_iva_medicamentos: true,
  },
};
