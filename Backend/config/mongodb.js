const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/whatsappclone', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const db = mongoose.connection;

db.on('connected', function() {
  console.log('✅ MongoDB Connected Successfully');
});

db.on('error', function(err) {
  console.log('❌ MongoDB connection error:', err);
});

module.exports = db;
