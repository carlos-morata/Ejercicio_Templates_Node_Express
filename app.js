const express = require("express");
const app = express();
const port = 3000;

// Iniciar el servidor
app.listen(port, () => {
    console.log('✅ Puerto de aplicación del tiempo! -> http://localhost:3000');
});

// Exportar la app para usarla en tests
module.exports = app;