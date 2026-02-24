import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Ticket, TicketDocument } from 'src/tickets/schemas/tickets.schema';
import {
  TicketStatusLog,
  TicketStatusLogDocument,
} from 'src/tickets/schemas/ticket-status-log.schema';
import { TicketStatus } from 'common/enums/ticket-status.enum';

@Injectable()
export class TicketsService {
  constructor(
    @InjectModel(Ticket.name)
    private ticketModel: Model<TicketDocument>,
    @InjectModel(TicketStatusLog.name)
    private logModel: Model<TicketStatusLogDocument>,
  ) {}

  async create(dto, userId) {
    return this.ticketModel.create({
      ...dto,
      owner: userId,
    });
  }

  async findAll() {
    return this.ticketModel.find().populate('owner assignedTo');
  }

  async findOne(id: string) {
    const ticket = await this.ticketModel
      .findById(id)
      .populate('owner assignedTo');

    if (!ticket) throw new NotFoundException('Ticket not found');
    return ticket;
  }

  async delete(id: string) {
    const ticket = await this.ticketModel.findByIdAndDelete(id);
    if (!ticket) throw new NotFoundException('Ticket not found');
  }

  async assign(id: string, assignedTo: string) {
    const ticket = await this.ticketModel.findById(id);
    if (!ticket) throw new NotFoundException('Ticket not found');

    ticket.assignedTo = assignedTo as any;
    return ticket.save();
  }

  async updateStatus(id: string, newStatus: TicketStatus, userId: string) {
    const ticket = await this.ticketModel.findById(id);
    if (!ticket) throw new NotFoundException('Ticket not found');

    const allowedTransitions = {
      OPEN: ['IN_PROGRESS'],
      IN_PROGRESS: ['RESOLVED'],
      RESOLVED: ['CLOSED'],
      CLOSED: [],
    };



    await this.logModel.create({
      ticket: ticket._id,
      oldStatus: ticket.status,
      newStatus,
      changedBy: userId,
    });

    ticket.status = newStatus;
    return ticket.save();
  }
}