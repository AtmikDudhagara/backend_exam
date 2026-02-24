import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { TicketStatus } from 'common/enums/ticket-status.enum';

export type TicketStatusLogDocument = TicketStatusLog & Document;

@Schema({ timestamps: true })
export class TicketStatusLog {
  @Prop({ type: Types.ObjectId, ref: 'Ticket', required: true })
  ticket: Types.ObjectId;

  @Prop({ required: true, enum: TicketStatus })
  oldStatus: TicketStatus;

  @Prop({ required: true, enum: TicketStatus })
  newStatus: TicketStatus;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  changedBy: Types.ObjectId;
}

export const TicketStatusLogSchema =
  SchemaFactory.createForClass(TicketStatusLog);
