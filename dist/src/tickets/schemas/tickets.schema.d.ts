import { Document, Types } from 'mongoose';
import { TicketStatus } from 'common/enums/ticket-status.enum';
import { TicketPriority } from 'common/enums/ticket-priority.enum';
export type TicketDocument = Ticket & Document;
export declare class Ticket {
    title: string;
    description: string;
    priority: TicketPriority;
    status: TicketStatus;
    owner: Types.ObjectId;
    assignedTo: Types.ObjectId;
}
export declare const TicketSchema: import("mongoose").Schema<Ticket, import("mongoose").Model<Ticket, any, any, any, (Document<unknown, any, Ticket, any, import("mongoose").DefaultSchemaOptions> & Ticket & {
    _id: Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}) | (Document<unknown, any, Ticket, any, import("mongoose").DefaultSchemaOptions> & Ticket & {
    _id: Types.ObjectId;
} & {
    __v: number;
}), any, Ticket>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Ticket, Document<unknown, {}, Ticket, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Ticket & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    title?: import("mongoose").SchemaDefinitionProperty<string, Ticket, Document<unknown, {}, Ticket, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Ticket & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    description?: import("mongoose").SchemaDefinitionProperty<string, Ticket, Document<unknown, {}, Ticket, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Ticket & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    priority?: import("mongoose").SchemaDefinitionProperty<TicketPriority, Ticket, Document<unknown, {}, Ticket, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Ticket & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    status?: import("mongoose").SchemaDefinitionProperty<TicketStatus, Ticket, Document<unknown, {}, Ticket, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Ticket & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    owner?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Ticket, Document<unknown, {}, Ticket, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Ticket & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    assignedTo?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Ticket, Document<unknown, {}, Ticket, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Ticket & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Ticket>;
