import { Component, OnInit, signal } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';

interface AlertaVencimiento {
  id: string;
  tipo: 'caducidad_proxima' | 'stock_bajo' | 'caducidad_hoy';
  medicamento: string;
  lote: string;
  diasRestantes: number;
  stock: number;
  fechaCaducidad: Date;
}

@Component({
  selector: 'pos-alertas-vencimiento',
  standalone: true,
  imports: [CommonModule, DatePipe],
  template: `
    <div class="page-header">
      <div class="page-title">
        <h4>Alertas de Vencimiento</h4>
        <h6>Medicamentos que requieren atención inmediata</h6>
      </div>
    </div>

    <div class="row">
      @for (alerta of alertas(); track alerta.id) {
        <div class="col-md-6 col-xl-4 mb-3">
          <div class="card border-0 shadow-sm h-100"
            [class.caducidad-vencida]="alerta.tipo === 'caducidad_hoy'"
            [class.caducidad-proxima]="alerta.tipo === 'caducidad_proxima'">
            <div class="card-body">
              <div class="d-flex align-items-center mb-2">
                <i class="ti ti-alert-triangle fs-4 me-2"
                  [class.text-danger]="alerta.tipo === 'caducidad_hoy'"
                  [class.text-warning]="alerta.tipo !== 'caducidad_hoy'"></i>
                <h6 class="mb-0">{{ alerta.medicamento }}</h6>
              </div>
              <p class="mb-1 text-muted small">Lote: <span class="lote-badge">{{ alerta.lote }}</span></p>
              <p class="mb-1 small">Vence: <strong>{{ alerta.fechaCaducidad | date:'dd/MM/yyyy' }}</strong></p>
              @if (alerta.diasRestantes <= 0) {
                <span class="badge bg-danger">VENCIDO</span>
              } @else {
                <span class="badge bg-warning text-dark">{{ alerta.diasRestantes }} días restantes</span>
              }
              <p class="mb-0 mt-2 small text-muted">Stock: {{ alerta.stock }} unidades</p>
            </div>
          </div>
        </div>
      } @empty {
        <div class="col-12">
          <div class="alert alert-success">
            <i class="ti ti-circle-check me-2"></i>
            No hay alertas de vencimiento activas.
          </div>
        </div>
      }
    </div>
  `,
})
export class AlertasVencimientoComponent implements OnInit {
  alertas = signal<AlertaVencimiento[]>([]);

  ngOnInit(): void {
    // TODO: obtener del servicio real
    this.alertas.set([
      {
        id: '1',
        tipo: 'caducidad_hoy',
        medicamento: 'Amoxicilina 500mg',
        lote: 'LOT-2024-001',
        diasRestantes: 0,
        stock: 30,
        fechaCaducidad: new Date(),
      },
      {
        id: '2',
        tipo: 'caducidad_proxima',
        medicamento: 'Paracetamol 500mg',
        lote: 'LOT-2025-123',
        diasRestantes: 12,
        stock: 200,
        fechaCaducidad: new Date(Date.now() + 12 * 86400000),
      },
    ]);
  }
}
