import { Sequelize } from 'sequelize';

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './wasl.sqlite',
  logging: false
});

export default sequelize;

