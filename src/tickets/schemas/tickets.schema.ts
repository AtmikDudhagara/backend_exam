import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { TicketStatus } from 'common/enums/ticket-status.enum';
import { TicketPriority } from 'common/enums/ticket-priority.enum';

export type TicketDocument = Ticket & Document;

@Schema({ timestamps: true })
export class Ticket {
  @Prop({ required: true, minlength: 5 })
  title: string;

  @Prop({ required: true, minlength: 10 })
  description: string;

  @Prop({ required: true, enum: TicketPriority })
  priority: TicketPriority;

  @Prop({ default: TicketStatus.OPEN, enum: TicketStatus })
  status: TicketStatus;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  owner: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  assignedTo: Types.ObjectId;
}

export const TicketSchema = SchemaFactory.createForClass(Ticket);