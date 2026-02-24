import { TicketPriority } from 'common/enums/ticket-priority.enum';
export declare class CreateTicketDto {
    title: string;
    description: string;
    priority: TicketPriority;
}
