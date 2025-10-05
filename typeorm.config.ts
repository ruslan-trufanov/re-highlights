import { DataSource } from 'typeorm';

const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'otheruser',
  password: 'otherpass',
  database: 'otherdb',
  migrations: ['migrations/*.{ts,js}'],
  synchronize: false,
});

export default AppDataSource;
