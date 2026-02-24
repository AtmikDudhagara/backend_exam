import { TicketsService } from './tickets.service';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { AssignTicketDto } from './dto/asign-ticket.dto';
import { UpdateStatusDto } from './dto/update-status.dto';
export declare class TicketsController {
    private readonly ticketsService;
    constructor(ticketsService: TicketsService);
    create(dto: CreateTicketDto, req: any): Promise<import("mongoose").Document<unknown, {}, import("./schemas/tickets.schema").TicketDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/tickets.schema").Ticket & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/tickets.schema").TicketDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/tickets.schema").Ticket & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, import("./schemas/tickets.schema").TicketDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/tickets.schema").Ticket & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    delete(id: string): Promise<void>;
    assign(id: string, dto: AssignTicketDto): Promise<import("mongoose").Document<unknown, {}, import("./schemas/tickets.schema").TicketDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/tickets.schema").Ticket & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    updateStatus(id: string, dto: UpdateStatusDto, req: any): Promise<import("mongoose").Document<unknown, {}, import("./schemas/tickets.schema").TicketDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/tickets.schema").Ticket & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
}
