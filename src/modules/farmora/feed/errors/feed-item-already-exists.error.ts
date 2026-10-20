import { AppError } from "@/shared/errors/app.error";

export class FeedItemAlreadyExistsError extends AppError {
    constructor(item: { name: string }) {
        super(`Inventory item '${item.name}' is already associated with this feed.`);

        this.name = "FeedItemAlreadyExistsError";
    }
}
