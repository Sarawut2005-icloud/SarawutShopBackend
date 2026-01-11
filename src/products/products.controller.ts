import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  create(@Body() createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }

  // ✅ Endpoint สำหรับ Dashboard
  @Get('stats')
  getStats() {
    return this.productsService.getStats();
  }

  // ✅ Search & Filter
  @Get()
  findAll(@Query() query: any) {
    return this.productsService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
    return this.productsService.update(id, updateProductDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productsService.remove(id);
  }
  
  // ✅ Coupon API
  @Post('coupon')
  checkCoupon(@Body() body: any) {
      if (body.code === 'SAVE30') return { code: 'SAVE30', discount: 30, message: 'ส่วนลด 30% ใช้งานได้', category: 'all' };
      return { message: 'ไม่พบโค้ด' };
  } 

  // ✅ Checkout API
  @Post('checkout')
  checkout(@Body() orderData: any) {
    console.log('Order received:', orderData); 
    return this.productsService.checkout(orderData.items); // ส่งเฉพาะ items ไป
  } 
}