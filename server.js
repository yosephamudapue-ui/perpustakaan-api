const express = require('express');
const bodyParser = require('body-parser');
const anggotaController = require('./controllers/anggotaControllers');
const petugasController = require('./controllers/petugasControllers');
const kategoriController = require('./controllers/kategoriControllers');
const bukuController = require('./controllers/bukuControllers');
const peminjamanController = require('./controllers/peminjamanControllers');
const detailPeminjamanController = require('./controllers/detailPeminjamanControllers');



const app = express();
const PORT = 3000;

app.use(bodyParser.json());

app.use('/anggota', anggotaController);
app.use('/petugas', petugasController);
app.use('/kategori', kategoriController);
app.use('/buku', bukuController);
app.use('/peminjaman', peminjamanController);
app.use('/detail_peminjaman', detailPeminjamanController);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});