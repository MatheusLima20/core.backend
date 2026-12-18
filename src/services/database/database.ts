import "reflect-metadata";

import dotenv from "dotenv";
import { DataSource, DataSourceOptions } from "typeorm";

import { StockMovementEntity } from "@/modules/stock/movement/stock-movement.entity";

import { IDatabase } from "./interface/database.interface";

dotenv.config();

function getEnv(name: string): string {
    const value = process.env[name];

    if (!value) {
        throw new Error(`Missing environment variable: ${name}`);
    }

    return value;
}

const config: DataSourceOptions = {
    type: "postgres",

    host: getEnv("DB_HOST"),
    port: Number(getEnv("DB_PORT")),
    username: getEnv("DB_USER"),
    password: getEnv("DB_PASSWORD"),
    database: getEnv("DB_DATABASE"),

    synchronize: false,
    logging: false,

    entities: [getEnv("PATH_ENTITY"), StockMovementEntity],
    migrations: [getEnv("PATH_MIGRATION")],
    subscribers: [getEnv("PATH_SUBSCRIBER")],
};

class DatabaseClass implements IDatabase {
    connection: DataSource;

    constructor() {
        this.connection = new DataSource(config);
    }

    async start(): Promise<void> {
        await this.connection.initialize();
    }
}

export const databaseClass = new DatabaseClass();
export const dataSource = databaseClass.connection;
