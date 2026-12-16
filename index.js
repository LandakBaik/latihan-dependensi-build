const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Intentional syntax error for Latihan 6 CI fail-fast test
app.get('/', (req, res => {
  res.json({
    status: 'ok',
    message: 'Latihan dependensi & build berhasil!',
    nodeVersion: process.version
  });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
