import { Request, Response } from "express";
import { resultResponse } from "@/shared/http/result-response";

import { VaccinationProtocolUsecase } from "../usecases/vaccination-protocol.usecase";

export class VaccinationProtocolController {
    constructor(private readonly usecase: VaccinationProtocolUsecase) {}

    async find(_request: Request, response: Response): Promise<Response> {
        return resultResponse(await this.usecase.find(), response);
    }
}
