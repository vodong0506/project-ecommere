// src/order/order.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { Order, OrderDocument, OrderStatus } from './schema/order.schema';

@Injectable()
export class OrderService {
  constructor(@InjectModel(Order.name) private orderModel: Model<OrderDocument>) {}

  async create(createOrderDto: CreateOrderDto): Promise<Order> {
    const totalPrice = createOrderDto.items.reduce((sum, item) => sum + item.price * item.amount, 0);
    const createdOrder = new this.orderModel({
      ...createOrderDto,
      items: createOrderDto.items.map(item => ({
        productId: new Types.ObjectId(item.productId),
        amount: item.amount,
        price: item.price,
      })),
      totalPrice,
      status: OrderStatus.PENDING,
    });
    return createdOrder.save();
  }

  async findAll(): Promise<Order[]> {
    return this.orderModel.find().populate('userId').populate('items.productId').exec();
  }

  async findOne(id: string): Promise<Order> {
    const order = await this.orderModel.findById(id).populate('userId').populate('items.productId').exec();
    if (!order) throw new NotFoundException(`Order with ID ${id} not found`);
    return order;
  }

  async update(id: string, updateOrderDto: UpdateOrderDto): Promise<Order> {
    const updated = await this.orderModel.findByIdAndUpdate(id, updateOrderDto, { new: true });
    if (!updated) throw new NotFoundException(`Order with ID ${id} not found`);
    return updated;
  }

  async remove(id: string): Promise<void> {
    const deleted = await this.orderModel.findByIdAndDelete(id);
    if (!deleted) throw new NotFoundException(`Order with ID ${id} not found`);
  }
}
