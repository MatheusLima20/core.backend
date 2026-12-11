import { AppError } from "@/shared/errors/app.error";

export class LightProgramStageNotFoundError extends AppError {
    constructor(stage: { uid?: string; weekStart?: number }) {
        super(
            stage.uid
                ? `Light program stage '${stage.uid}' not found.`
                : `Light program stage for week '${stage.weekStart}' not found.`
        );

        this.name = "LightProgramStageNotFoundError";
    }
}
