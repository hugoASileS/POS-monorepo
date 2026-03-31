import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ProductoCaducidad {
  id: string;
  nombre: string;
  lote: string;
  fechaCaducidad: Date;
  stock: number;
  diasRestantes: number;
  estado: 'ok' | 'proximo' | 'vencido';
}

@Component({
  selector: 'pos-caducidad',
  standalone: true,
  imports: [CommonModule, FormsModule, DatePipe],
  template: `
    <div class="page-header">
      <div class="page-title">
        <h4>Control de Caducidades</h4>
        <h6>Gestiona los medicamentos próximos a vencer</h6>
      </div>
    </div>

    <div class="card">
      <div class="card-body">
        <!-- Filtros -->
        <div class="row mb-3">
          <div class="col-md-4">
            <select class="form-select" [(ngModel)]="filtroEstado" (change)="filtrar()">
              <option value="todos">Todos</option>
              <option value="vencido">Vencidos</option>
              <option value="proximo">Próximos (30 días)</option>
              <option value="ok">En buen estado</option>
            </select>
          </div>
          <div class="col-md-4">
            <input
              type="text"
              class="form-control"
              placeholder="Buscar medicamento..."
              [(ngModel)]="busqueda"
              (input)="filtrar()"
            />
          </div>
        </div>

        <!-- Tabla -->
        <div class="table-responsive">
          <table class="table table-striped">
            <thead>
              <tr>
                <th>Medicamento</th>
                <th>Lote</th>
                <th>Fecha Caducidad</th>
                <th>Días Restantes</th>
                <th>Stock</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              @for (item of productosFiltrados(); track item.id) {
                <tr [class.table-danger]="item.estado === 'vencido'"
                    [class.table-warning]="item.estado === 'proximo'">
                  <td>{{ item.nombre }}</td>
                  <td><span class="lote-badge">{{ item.lote }}</span></td>
                  <td>{{ item.fechaCaducidad | date:'dd/MM/yyyy' }}</td>
                  <td>
                    @if (item.estado === 'vencido') {
                      <span class="badge bg-danger">Vencido</span>
                    } @else {
                      {{ item.diasRestantes }} días
                    }
                  </td>
                  <td>{{ item.stock }}</td>
                  <td>
                    <span class="badge"
                      [class.bg-success]="item.estado === 'ok'"
                      [class.bg-warning]="item.estado === 'proximo'"
                      [class.bg-danger]="item.estado === 'vencido'">
                      {{ item.estado | titlecase }}
                    </span>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="6" class="text-center text-muted">Sin registros</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
})
export class CaducidadComponent implements OnInit {
  filtroEstado = 'todos';
  busqueda = '';

  private todos = signal<ProductoCaducidad[]>([]);
  productosFiltrados = signal<ProductoCaducidad[]>([]);

  ngOnInit(): void {
    // TODO: reemplazar con llamada al servicio real
    const mock: ProductoCaducidad[] = [
      {
        id: '1',
        nombre: 'Amoxicilina 500mg',
        lote: 'LOT-2024-001',
        fechaCaducidad: new Date('2025-02-01'),
        stock: 50,
        diasRestantes: -55,
        estado: 'vencido',
      },
      {
        id: '2',
        nombre: 'Paracetamol 500mg',
        lote: 'LOT-2025-123',
        fechaCaducidad: new Date(Date.now() + 15 * 86400000),
        stock: 200,
        diasRestantes: 15,
        estado: 'proximo',
      },
      {
        id: '3',
        nombre: 'Ibuprofeno 400mg',
        lote: 'LOT-2026-010',
        fechaCaducidad: new Date('2026-12-31'),
        stock: 150,
        diasRestantes: 300,
        estado: 'ok',
      },
    ];
    this.todos.set(mock);
    this.filtrar();
  }

  filtrar(): void {
    let result = this.todos();
    if (this.filtroEstado !== 'todos') {
      result = result.filter((p) => p.estado === this.filtroEstado);
    }
    if (this.busqueda.trim()) {
      const q = this.busqueda.toLowerCase();
      result = result.filter(
        (p) =>
          p.nombre.toLowerCase().includes(q) ||
          p.lote.toLowerCase().includes(q)
      );
    }
    this.productosFiltrados.set(result);
  }
}
