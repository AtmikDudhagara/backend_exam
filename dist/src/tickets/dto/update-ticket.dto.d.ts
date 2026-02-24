import { CreateTicketDto } from './create-ticket.dto';
import { TicketPriority } from 'common/enums/ticket-priority.enum';
declare const UpdateTicketDto_base: import("@nestjs/mapped-types").MappedType<Partial<CreateTicketDto>>;
export declare class UpdateTicketDto extends UpdateTicketDto_base {
    title: string;
    description: string;
    priority: TicketPriority;
}
export {};
