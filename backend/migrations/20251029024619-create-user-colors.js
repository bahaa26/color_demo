"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("user_colors", {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      selected_colors: {
        type: Sequelize.STRING(200),
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("user_colors");
  },
};
