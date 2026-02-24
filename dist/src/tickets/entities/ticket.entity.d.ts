import { TicketPriority } from 'common/enums/ticket-priority.enum';
import { TicketStatus } from 'common/enums/ticket-status.enum';
export declare class Ticket {
    title: string;
    description: string;
    priority: TicketPriority;
    status: TicketStatus;
    owner: string;
    assignedTo: string;
}
