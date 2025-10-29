"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert("colors", [
      { name: "Red" },
      { name: "Blue" },
      { name: "Green" },
      { name: "Yellow" },
      { name: "Purple" },
    ]);
    await queryInterface.bulkInsert("user_colors", [{ selected_colors: "" }]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("colors", null, {});
    await queryInterface.bulkDelete("user_colors", null, {});
  },
};
