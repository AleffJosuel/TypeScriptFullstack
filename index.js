// Projeto em construção: API Express simples para praticar back-end antes de migrar para TypeScript.

const path = require('path');
const express = require('express');
const app = express();
const port = 3000;

// Serve os arquivos estáticos da pasta public/ (front-end simples que consome esta API)
app.use(express.static(path.join(__dirname, 'public')));

// Endpoint de health check, usado para confirmar que o servidor está no ar
app.get("/health", (req, res) => {
    res.json({ status: "ok"});
});

app.listen(port, () => {
    console.log(`servidor rodando em http://localhost:${port}`);

});