import { IsEnum, IsNotEmpty, MinLength } from 'class-validator';
import { TicketPriority } from 'common/enums/ticket-priority.enum';

export class CreateTicketDto {
  @IsNotEmpty()
  @MinLength(5)
  title: string;

  @IsNotEmpty()
  @MinLength(10)
  description: string;

  @IsEnum(TicketPriority)
  priority: TicketPriority;
}