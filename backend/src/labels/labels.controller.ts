import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
  UsePipes,
} from '@nestjs/common';
import { LabelsService } from './labels.service.js';
import {
  type CreateLabelDto,
  type UpdateLabelDto,
  CreateLabelSchema,
  UpdateLabelSchema,
} from './dto/label.dto.js';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard.js';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import { type RequestWithUser } from '../common/types/request.types.js';

@Controller('labels')
@UseGuards(JwtAuthGuard)
export class LabelsController {
  constructor(private readonly labelsService: LabelsService) {}

  @Get()
  async findAll(@Request() req: RequestWithUser) {
    const userId: string = req.user.sub;
    return this.labelsService.findAll(userId);
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Request() req: RequestWithUser) {
    const userId: string = req.user.sub;
    return this.labelsService.findOne(id, userId);
  }

  @Post()
  @UsePipes(new ZodValidationPipe(CreateLabelSchema))
  async create(
    @Body() createLabelDto: CreateLabelDto,
    @Request() req: RequestWithUser,
  ) {
    const userId: string = req.user.sub;
    return this.labelsService.create(createLabelDto, userId);
  }

  @Put(':id')
  @UsePipes(new ZodValidationPipe(UpdateLabelSchema))
  async update(
    @Param('id') id: string,
    @Body() updateLabelDto: UpdateLabelDto,
    @Request() req: RequestWithUser,
  ) {
    const userId: string = req.user.sub;
    return this.labelsService.update(id, updateLabelDto, userId);
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @Request() req: RequestWithUser) {
    const userId: string = req.user.sub;
    return this.labelsService.remove(id, userId);
  }
}
