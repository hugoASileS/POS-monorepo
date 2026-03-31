import { Component, inject, signal, computed, OnInit, OnDestroy, Renderer2 } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import {
  ApexAxisChartSeries,
  ApexChart,
  ApexDataLabels,
  ApexPlotOptions,
  ApexYAxis,
  ApexXAxis,
  ApexFill,
  NgApexchartsModule,
} from 'ng-apexcharts';
import { forkJoin } from 'rxjs';
import { routes } from '../../../core/core.index';
import { DashboardService, DashboardStats, ProductoVencido } from '../../../core/services/dashboard.service';

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  yaxis: ApexYAxis;
  xaxis: ApexXAxis;
  colors: string[];
  fill: ApexFill;
};

const CHART_DEFAULTS: Partial<ChartOptions> = {
  colors: ['#28C76F', '#EA5455'],
  chart: { type: 'bar', height: 320, stacked: true, zoom: { enabled: true } },
  plotOptions: {
    bar: {
      horizontal: false,
      borderRadius: 4,
      borderRadiusApplication: 'end',
      borderRadiusWhenStacked: 'all',
      columnWidth: '20%',
    },
  },
  dataLabels: { enabled: false },
  fill: { opacity: 1 },
};

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.scss',
  imports: [RouterLink, CommonModule, NgApexchartsModule, CurrencyPipe, DatePipe],
})
export class AdminDashboardComponent implements OnInit, OnDestroy {
  readonly routes = routes;

  private readonly dashboardService = inject(DashboardService);
  private readonly renderer = inject(Renderer2);

  readonly loading = signal(true);
  readonly stats = signal<DashboardStats | null>(null);
  readonly vencidos = signal<ProductoVencido[]>([]);
  readonly errorMsg = signal<string | null>(null);

  readonly chartOptions = computed<Partial<ChartOptions>>(() => {
    const meses = this.stats()?.ventasPorMes ?? [];
    const categorias = meses.length
      ? meses.map((m) => m.mes)
      : ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'];
    const serieVentas = meses.length
      ? meses.map((m) => m.monto)
      : [0, 0, 0, 0, 0, 0];

    return {
      ...CHART_DEFAULTS,
      series: [{ name: 'Ventas', data: serieVentas }],
      xaxis: { categories: categorias },
      yaxis: { min: 0, tickAmount: 5 },
    };
  });

  ngOnInit(): void {
    this.renderer.addClass(document.body, 'custom-date-picker');
    this.loadData();
  }

  ngOnDestroy(): void {
    this.renderer.removeClass(document.body, 'custom-date-picker');
  }

  private loadData(): void {
    forkJoin({
      stats: this.dashboardService.getStats(),
      vencidos: this.dashboardService.getVencidos(),
    }).subscribe({
      next: ({ stats, vencidos }) => {
        this.stats.set(stats);
        this.vencidos.set(vencidos);
        this.loading.set(false);
      },
      error: () => {
        this.errorMsg.set('No se pudieron cargar los datos del dashboard.');
        this.loading.set(false);
      },
    });
  }
}