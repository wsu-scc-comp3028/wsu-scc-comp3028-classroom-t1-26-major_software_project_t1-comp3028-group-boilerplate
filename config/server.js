import createError from 'http-errors';
import cookieParser from 'cookie-parser';
import logger from 'morgan';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

// ✅ FIX: recreate __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Set the server port
export const port = 3000;

export function setup (app) {
    app.use(logger('dev'));
    app.use(express.json());
    app.use(express.urlencoded({ extended: false }));
    app.use(cookieParser());

    app.use(express.static(path.join(__dirname, '..', 'public')));

    // ✅ FIXED PATH
    app.set('views', path.join(__dirname, '..', 'views'));
    app.set('view engine', 'ejs');
};

export function errorHandling(app) {
    app.use((req, res, next) => {
        next(createError(404));
    });

    app.use((err, req, res, next) => {
        res.locals.message = err.message;
        res.locals.error = req.app.get('env') === 'development' ? err : {};

        res.status(err.status || 500);
        res.render('error', { title: 'Error' });
    });
}