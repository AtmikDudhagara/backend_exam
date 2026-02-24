import { Model } from 'mongoose';
import { Ticket, TicketDocument } from 'src/tickets/schemas/tickets.schema';
import { TicketStatusLogDocument } from 'src/tickets/schemas/ticket-status-log.schema';
import { TicketStatus } from 'common/enums/ticket-status.enum';
export declare class TicketsService {
    private ticketModel;
    private logModel;
    constructor(ticketModel: Model<TicketDocument>, logModel: Model<TicketStatusLogDocument>);
    create(dto: any, userId: any): Promise<import("mongoose").Document<unknown, {}, TicketDocument, {}, import("mongoose").DefaultSchemaOptions> & Ticket & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(): Promise<(import("mongoose").Document<unknown, {}, TicketDocument, {}, import("mongoose").DefaultSchemaOptions> & Ticket & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, TicketDocument, {}, import("mongoose").DefaultSchemaOptions> & Ticket & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    delete(id: string): Promise<void>;
    assign(id: string, assignedTo: string): Promise<import("mongoose").Document<unknown, {}, TicketDocument, {}, import("mongoose").DefaultSchemaOptions> & Ticket & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    updateStatus(id: string, newStatus: TicketStatus, userId: string): Promise<import("mongoose").Document<unknown, {}, TicketDocument, {}, import("mongoose").DefaultSchemaOptions> & Ticket & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
}
