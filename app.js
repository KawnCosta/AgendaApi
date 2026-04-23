const URL_BASE = '/api.agenda';
const express = require('express');
const app = express();
const morgan = require('morgan');
app.use(morgan('dev'));
const bodyParser = require('body-parser');
app.use(bodyParser.urlencoded({extended: false}));
app.use(bodyParser.json());

app.use(URL_BASE, (req, res, next) => {
    res.status(200).send({
        resposta: 'API de Agenda'
    });
});

app.use((req, res, next) => {
    const erro = new Error('Rota Inexistente');
    erro.status = 404;
    next(erro);
});
    

module.exports = app;