const up = (pgm) => {
  pgm.createTable('contact_messages', {
    id: 'id',
    name: {
      type: 'VARCHAR(255)',
      notNull: true,
    },
    email: {
      type: 'VARCHAR(255)',
      notNull: true,
    },
    message: {
      type: 'TEXT',
      notNull: true,
    },
    created_at: {
      type: 'VARCHAR(255)', // Mengubah tipe data menjadi VARCHAR
      notNull: true,
    },
  });
};

const down = (pgm) => {
  pgm.dropTable('contact_messages');
};

module.exports = { up, down };