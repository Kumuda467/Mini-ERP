exports.up = function(knex) {
  return knex.schema
    .createTable('vendors', (t) => {
      t.increments('id').primary();
      t.string('name').notNullable();
      t.string('contact');
      t.timestamps(true, true);
    })
    .createTable('customers', (t) => {
      t.increments('id').primary();
      t.string('name').notNullable();
      t.string('contact');
      t.timestamps(true, true);
    });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('customers').dropTableIfExists('vendors');
};