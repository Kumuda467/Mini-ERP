exports.up = function (knex) {
  return knex.schema
    .createTable('roles', (t) => {
      t.increments('id').primary();
      t.string('name').notNullable().unique();
    })
    .createTable('users', (t) => {
      t.increments('id').primary();
      t.string('username').notNullable().unique();
      t.string('email').notNullable().unique();
      t.string('password_hash').notNullable();
      t.integer('role_id').unsigned().references('id').inTable('roles');
      t.timestamps(true, true);
    })
    .createTable('projects', (t) => {
      t.increments('id').primary();
      t.string('name').notNullable();
      t.decimal('budget', 14, 2).defaultTo(0);
      t.decimal('spent', 14, 2).defaultTo(0);
      t.integer('progress').defaultTo(0); // percent
      t.date('start_date');
      t.date('end_date');
      t.timestamps(true, true);
    })
    .createTable('invoices', (t) => {
      t.increments('id').primary();
      t.integer('project_id').unsigned().references('id').inTable('projects');
      t.string('number').notNullable();
      t.decimal('amount', 14, 2).notNullable();
      t.string('currency', 10).defaultTo('USD');
      t.date('due_date');
      t.string('status').defaultTo('draft');
      t.timestamps(true, true);
    })
    .createTable('payments', (t) => {
      t.increments('id').primary();
      t.integer('invoice_id').unsigned().references('id').inTable('invoices');
      t.decimal('amount', 14, 2).notNullable();
      t.string('currency', 10).defaultTo('USD');
      t.date('paid_at');
      t.timestamps(true, true);
    })
    .createTable('accounts', (t) => {
      t.increments('id').primary();
      t.string('code').notNullable().unique();
      t.string('name').notNullable();
      t.string('type');
      t.decimal('balance', 14, 2).defaultTo(0);
      t.timestamps(true, true);
    })
    .createTable('journal_entries', (t) => {
      t.increments('id').primary();
      t.integer('account_id').unsigned().references('id').inTable('accounts');
      t.decimal('debit', 14, 2).defaultTo(0);
      t.decimal('credit', 14, 2).defaultTo(0);
      t.string('description');
      t.date('entry_date');
      t.string('status').defaultTo('pending');
      t.timestamps(true, true);
    })
    .createTable('exchange_rates', (t) => {
      t.increments('id').primary();
      t.string('base_currency', 10).notNullable();
      t.string('target_currency', 10).notNullable();
      t.decimal('rate', 20, 8).notNullable();
      t.date('date').defaultTo(knex.fn.now());
      t.timestamps(true, true);
    })
    .createTable('risk_logs', (t) => {
      t.increments('id').primary();
      t.integer('project_id').unsigned().references('id').inTable('projects');
      t.integer('risk_score').notNullable();
      t.string('risk_level');
      t.text('notes');
      t.timestamps(true, true);
    })
    .createTable('audit_logs', (t) => {
      t.increments('id').primary();
      t.integer('user_id').unsigned().references('id').inTable('users');
      t.string('action');
      t.jsonb('metadata');
      t.timestamps(true, true);
    });
};

exports.down = function (knex) {
  return knex.schema
    .dropTableIfExists('audit_logs')
    .dropTableIfExists('risk_logs')
    .dropTableIfExists('exchange_rates')
    .dropTableIfExists('journal_entries')
    .dropTableIfExists('accounts')
    .dropTableIfExists('payments')
    .dropTableIfExists('invoices')
    .dropTableIfExists('projects')
    .dropTableIfExists('users')
    .dropTableIfExists('roles');
};
