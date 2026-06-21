import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { type CreateLabelDto, type UpdateLabelDto } from './dto/label.dto.js';

@Injectable()
export class LabelsService {
  constructor(private readonly prisma: PrismaService) {}

  // Get all labels for a user
  async findAll(userId: string) {
    return this.prisma.label.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  // Get a single label by ID
  async findOne(id: string, userId: string) {
    const label = await this.prisma.label.findFirst({
      where: { id, userId },
    });

    if (!label) {
      throw new NotFoundException('Label not found');
    }

    return label;
  }

  // Create a new label
  async create(createLabelDto: CreateLabelDto, userId: string) {
    // Check if label with same name already exists for this user
    const existingLabel = await this.prisma.label.findUnique({
      where: {
        name_userId: {
          name: createLabelDto.name,
          userId,
        },
      },
    });

    if (existingLabel) {
      throw new ConflictException('Label with this name already exists');
    }

    return this.prisma.label.create({
      data: {
        name: createLabelDto.name,
        userId,
      },
    });
  }

  // Update a label
  async update(id: string, updateLabelDto: UpdateLabelDto, userId: string) {
    // Check if label exists and belongs to user
    await this.findOne(id, userId);

    // Check if new name conflicts with existing label
    const existingLabel = await this.prisma.label.findUnique({
      where: {
        name_userId: {
          name: updateLabelDto.name,
          userId,
        },
      },
    });

    if (existingLabel && existingLabel.id !== id) {
      throw new ConflictException('Label with this name already exists');
    }

    return this.prisma.label.update({
      where: { id },
      data: { name: updateLabelDto.name },
    });
  }

  // Delete a label
  async remove(id: string, userId: string) {
    // Check if label exists and belongs to user
    await this.findOne(id, userId);

    await this.prisma.label.delete({
      where: { id },
    });

    return { message: 'Label deleted successfully' };
  }
}
