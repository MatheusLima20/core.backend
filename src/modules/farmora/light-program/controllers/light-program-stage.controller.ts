import { Request, Response } from "express";

import { resultResponse } from "@/shared/http/result-response";

import { FindLightProgramStagesDTO } from "../dtos/find-light-program-stages.dto";
import { LightProgramStageUsecase } from "../usecases/light-program-stage.usecase";

export class LightProgramStageController {
    constructor(private readonly usecase: LightProgramStageUsecase) {}

    async find(request: Request, response: Response): Promise<Response> {
        const filters: FindLightProgramStagesDTO = {
            weekStart: request.query.weekStart ? Number(request.query.weekStart) : undefined,
            weekEnd: request.query.weekEnd ? Number(request.query.weekEnd) : undefined,
            dayStart: request.query.dayStart ? Number(request.query.dayStart) : undefined,
            dayEnd: request.query.dayEnd ? Number(request.query.dayEnd) : undefined,
            page: request.query.page ? Number(request.query.page) : undefined,
            limit: request.query.limit ? Number(request.query.limit) : undefined,
            orderBy: request.query.orderBy as FindLightProgramStagesDTO["orderBy"],
            order: request.query.order as FindLightProgramStagesDTO["order"],
        };

        const result = await this.usecase.find(filters);

        return resultResponse(result, response);
    }

    async findByUID(request: Request, response: Response): Promise<Response> {
        const result = await this.usecase.findByUID(request.params.uid);

        return resultResponse(result, response);
    }

    async findByAge(request: Request, response: Response): Promise<Response> {
        const daysOfLife = Number(request.params.daysOfLife);

        const result = await this.usecase.findByAge(daysOfLife);

        return resultResponse(result, response);
    }
}
