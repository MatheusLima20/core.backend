import { Router } from "express";

import { AuthMiddleware } from "@/modules/auth/middleware/auth.middleware";
import { JWTTokenProvider } from "@/modules/auth/providers/implementations/jwt-token-provider";
import { dataSource } from "@/services/database/database";

import { VaccinationProtocolEntity } from "../entities/vaccination-protocol.entity";
import { VaccinationProtocolController } from "../controllers/vaccination-protocol.controller";
import { TypeORMVaccinationProtocolRepository } from "../repositories/implementations/typeorm-vaccination-protocol.repository";
import { VaccinationProtocolUsecase } from "../usecases/vaccination-protocol.usecase";

const router = Router();
const authMiddleware = new AuthMiddleware(new JWTTokenProvider());
router.use(authMiddleware.handle.bind(authMiddleware));
router.get("/find", async (request, response) => {
    const repository = new TypeORMVaccinationProtocolRepository(dataSource.getRepository(VaccinationProtocolEntity));
    const usecase = new VaccinationProtocolUsecase(repository);
    await new VaccinationProtocolController(usecase).find(request, response);
});

export default { path: "/vaccination-protocol", router };
