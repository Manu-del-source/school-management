const fs = require('fs').promises;
const path = require('path');

const DB_PATH = path.join(__dirname, 'school.json');

let dbData = {
  users: [],
  courses: [],
  transactions: []
};

const initDB = async () => {
  try {
    const data = await fs.readFile(DB_PATH, 'utf8');
    dbData = JSON.parse(data);
    console.log("JSON Database Loaded (school.json) 📁");
  } catch (error) {
    if (error.code === 'ENOENT') {
      // If the file doesn't exist, create it with default data
      await fs.writeFile(DB_PATH, JSON.stringify(dbData, null, 2));
      console.log("New JSON Database Created (school.json) 📁");
    } else {
      console.error("Error reading or parsing database file:", error);
      throw error; // Re-throw other errors
    }
  }
  return {
    data: dbData,
    write: async () => {
      await fs.writeFile(DB_PATH, JSON.stringify(dbData, null, 2));
    }
  };
};

module.exports = { initDB };
