import { IsEnum } from 'class-validator';
import { TicketStatus } from 'common/enums/ticket-status.enum';

export class UpdateStatusDto {
  @IsEnum(TicketStatus)
  status: TicketStatus;
}