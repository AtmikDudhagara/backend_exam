import { Document, Types } from 'mongoose';
import { TicketStatus } from 'common/enums/ticket-status.enum';
export type TicketStatusLogDocument = TicketStatusLog & Document;
export declare class TicketStatusLog {
    ticket: Types.ObjectId;
    oldStatus: TicketStatus;
    newStatus: TicketStatus;
    changedBy: Types.ObjectId;
}
export declare const TicketStatusLogSchema: import("mongoose").Schema<TicketStatusLog, import("mongoose").Model<TicketStatusLog, any, any, any, (Document<unknown, any, TicketStatusLog, any, import("mongoose").DefaultSchemaOptions> & TicketStatusLog & {
    _id: Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}) | (Document<unknown, any, TicketStatusLog, any, import("mongoose").DefaultSchemaOptions> & TicketStatusLog & {
    _id: Types.ObjectId;
} & {
    __v: number;
}), any, TicketStatusLog>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, TicketStatusLog, Document<unknown, {}, TicketStatusLog, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<TicketStatusLog & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    ticket?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, TicketStatusLog, Document<unknown, {}, TicketStatusLog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<TicketStatusLog & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    oldStatus?: import("mongoose").SchemaDefinitionProperty<TicketStatus, TicketStatusLog, Document<unknown, {}, TicketStatusLog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<TicketStatusLog & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    newStatus?: import("mongoose").SchemaDefinitionProperty<TicketStatus, TicketStatusLog, Document<unknown, {}, TicketStatusLog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<TicketStatusLog & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    changedBy?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, TicketStatusLog, Document<unknown, {}, TicketStatusLog, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<TicketStatusLog & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, TicketStatusLog>;
