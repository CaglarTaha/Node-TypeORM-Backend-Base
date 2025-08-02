// src/core/data-source.ts
import 'reflect-metadata';
import { DataSource } from 'typeorm';
import config from './config';
import { User } from '../entity/user.entity';
import { Role } from '../entity/role.entity';



export const AppDataSource = new DataSource({
  type: 'mysql',
  host: config.database.host,
  port: parseInt(config.database.port, 10),
  username: config.database.username,
  password: config.database.password,
  database: config.database.database,
  synchronize: true,
  logging: false,
  entities: [User, Role], // Simplified entities array
  migrations: [],
  subscribers: [],
});
