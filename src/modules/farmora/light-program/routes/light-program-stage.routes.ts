import { Router } from "express";

import { AuthMiddleware } from "@/modules/auth/middleware/auth.middleware";
import { JWTTokenProvider } from "@/modules/auth/providers/implementations/jwt-token-provider";

import { makeLightProgramStageController } from "../factories/light-program-stage-controller.factory";

const router = Router();

const tokenProvider = new JWTTokenProvider();

const authMiddleware = new AuthMiddleware(tokenProvider);

router.use(authMiddleware.handle.bind(authMiddleware));

router.get("/find-by-age/:daysOfLife", async (request, response) => {
    const controller = makeLightProgramStageController();

    await controller.findByAge(request, response);
});

router.get("/find/:uid", async (request, response) => {
    const controller = makeLightProgramStageController();

    await controller.findByUID(request, response);
});

router.get("/find", async (request, response) => {
    const controller = makeLightProgramStageController();

    await controller.find(request, response);
});

export default {
    path: "/light-program",
    router,
};
