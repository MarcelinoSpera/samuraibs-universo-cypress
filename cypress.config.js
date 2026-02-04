const { defineConfig } = require("cypress");
const { Pool } = require("pg");

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://localhost:3000",
    
    setupNodeEvents(on, config) {

      const pool = new Pool({
        host: 'db.brgwnidautkskxqvvybv.supabase.co',
        user: 'postgres',
        password: 'CypressMarcelino@123',
        database: 'postgres',
        port: 5432
      });

      on('task', {
        removeUser(email) {
          return pool.query(
            'DELETE FROM public.users WHERE email = $1',
            [email]
          ).then(result => {
            return { success: true, rows: result.rowCount };
          }).catch(error => {
            throw error;
          });
        }
      });

      return config;
    },
  },
});
