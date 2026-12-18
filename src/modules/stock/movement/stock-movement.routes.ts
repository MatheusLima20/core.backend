import { Router } from "express";

import { AuthMiddleware } from "@/modules/auth/middleware/auth.middleware";
import { JWTTokenProvider } from "@/modules/auth/providers/implementations/jwt-token-provider";
import { dataSource } from "@/services/database/database";
import { isFailure } from "@/shared/result/result.guard";

import { StockMovementType } from "./stock-movement.entity";
import { RegisterMovementDTO,StockMovementUsecase } from "./stock-movement.usecase";

const router = Router();
const authMiddleware = new AuthMiddleware(new JWTTokenProvider());
router.use(authMiddleware.handle.bind(authMiddleware));

router.get("/:stockUID", async (request, response) => {
    const usecase = new StockMovementUsecase(request.auth, dataSource);
    const result = await usecase.find(request.params.stockUID);
    if (isFailure(result)) {
        response.status(400).json(result.error);
        return;
    }
    response.status(200).json(result.data);
});

router.post("/register", async (request, response) => {
    const usecase = new StockMovementUsecase(request.auth, dataSource);
    const data: RegisterMovementDTO = {
        stockUID: request.body.stockUID,
        type: request.body.type as RegisterMovementDTO["type"],
        quantity: Number(request.body.quantity),
        description: request.body.description,
    };

    if (
        ![StockMovementType.ENTRY, StockMovementType.EXIT, StockMovementType.ADJUSTMENT].includes(
            request.body.type as StockMovementType
        )
    ) {
        response.status(400).json({ message: "Invalid movement type." });
        return;
    }

    const result = await usecase.register(data);
    if (isFailure(result)) {
        response.status(result.error.statusCode).json(result.error);
        return;
    }
    response.status(201).json(result.data);
});

export default {
    path: "/stock/movement",
    router,
};
