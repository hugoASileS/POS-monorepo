import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike, FindManyOptions } from 'typeorm';
import { ProductEntity } from './entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { PartialType } from '@nestjs/mapped-types';

class UpdateProductDto extends PartialType(CreateProductDto) {}

export interface ProductFilter {
  search?: string;
  categoriaId?: string;
  estado?: string;
  page?: number;
  limit?: number;
}

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(ProductEntity)
    private readonly repo: Repository<ProductEntity>
  ) {}

  async findAll(filter: ProductFilter = {}) {
    const { search, categoriaId, estado, page = 1, limit = 20 } = filter;
    const where: FindManyOptions<ProductEntity>['where'] = {};

    if (search) where['nombre'] = ILike(`%${search}%`);
    if (categoriaId) where['categoriaId'] = categoriaId;
    if (estado) where['estado'] = estado as any;

    const [data, total] = await this.repo.findAndCount({
      where,
      relations: ['categoria'],
      skip: (page - 1) * limit,
      take: limit,
      order: { nombre: 'ASC' },
    });

    return { data, total, page, limit, pages: Math.ceil(total / limit) };
  }

  async findOne(id: string): Promise<ProductEntity> {
    const product = await this.repo.findOne({
      where: { id },
      relations: ['categoria'],
    });
    if (!product) throw new NotFoundException(`Producto ${id} no encontrado`);
    return product;
  }

  async findByBarcode(codigoBarras: string): Promise<ProductEntity> {
    const product = await this.repo.findOne({ where: { codigoBarras } });
    if (!product)
      throw new NotFoundException(`Código de barras ${codigoBarras} no encontrado`);
    return product;
  }

  async create(dto: CreateProductDto): Promise<ProductEntity> {
    const exists = await this.repo.findOne({ where: { sku: dto.sku } });
    if (exists) throw new ConflictException(`El SKU ${dto.sku} ya existe`);
    const product = this.repo.create(dto);
    return this.repo.save(product);
  }

  async update(id: string, dto: UpdateProductDto): Promise<ProductEntity> {
    const product = await this.findOne(id);
    Object.assign(product, dto);
    return this.repo.save(product);
  }

  async remove(id: string): Promise<void> {
    const product = await this.findOne(id);
    await this.repo.softDelete(product.id);
  }

  async adjustStock(id: string, delta: number): Promise<ProductEntity> {
    const product = await this.findOne(id);
    product.stock = Math.max(0, product.stock + delta);
    return this.repo.save(product);
  }
}
