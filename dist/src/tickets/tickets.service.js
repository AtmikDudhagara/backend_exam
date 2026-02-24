"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TicketsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const tickets_schema_1 = require("./schemas/tickets.schema");
const ticket_status_log_schema_1 = require("./schemas/ticket-status-log.schema");
let TicketsService = class TicketsService {
    ticketModel;
    logModel;
    constructor(ticketModel, logModel) {
        this.ticketModel = ticketModel;
        this.logModel = logModel;
    }
    async create(dto, userId) {
        return this.ticketModel.create({
            ...dto,
            owner: userId,
        });
    }
    async findAll() {
        return this.ticketModel.find().populate('owner assignedTo');
    }
    async findOne(id) {
        const ticket = await this.ticketModel
            .findById(id)
            .populate('owner assignedTo');
        if (!ticket)
            throw new common_1.NotFoundException('Ticket not found');
        return ticket;
    }
    async delete(id) {
        const ticket = await this.ticketModel.findByIdAndDelete(id);
        if (!ticket)
            throw new common_1.NotFoundException('Ticket not found');
    }
    async assign(id, assignedTo) {
        const ticket = await this.ticketModel.findById(id);
        if (!ticket)
            throw new common_1.NotFoundException('Ticket not found');
        ticket.assignedTo = assignedTo;
        return ticket.save();
    }
    async updateStatus(id, newStatus, userId) {
        const ticket = await this.ticketModel.findById(id);
        if (!ticket)
            throw new common_1.NotFoundException('Ticket not found');
        const allowedTransitions = {
            OPEN: ['IN_PROGRESS'],
            IN_PROGRESS: ['RESOLVED'],
            RESOLVED: ['CLOSED'],
            CLOSED: [],
        };
        await this.logModel.create({
            ticket: ticket._id,
            oldStatus: ticket.status,
            newStatus,
            changedBy: userId,
        });
        ticket.status = newStatus;
        return ticket.save();
    }
};
exports.TicketsService = TicketsService;
exports.TicketsService = TicketsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(tickets_schema_1.Ticket.name)),
    __param(1, (0, mongoose_1.InjectModel)(ticket_status_log_schema_1.TicketStatusLog.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model])
], TicketsService);
//# sourceMappingURL=tickets.service.js.map