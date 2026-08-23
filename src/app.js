import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const currentFile = fileURLToPath(import.meta.url);
const projectRoot = path.dirname(path.dirname(currentFile));
const port = Number(process.env.PORT || 7600);

app.set('view engine', 'ejs');
app.set('views', path.join(projectRoot, 'pages'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(projectRoot));
app.use('/vendor', express.static(path.join(projectRoot, 'node_modules', 'axios', 'dist')));

app.get('/', (_request, response) => {
	response.sendFile(path.join(projectRoot, 'index.html'));
});

app.get('/users', (_request, response) => {
	response.sendFile(path.join(projectRoot, 'index.html'));
});

app.get('/users/create', (_request, response) => {
	response.render('users/createUser');
});

app.get('/users/admin', (_request, response) => {
	response.render('users/AdminUser');
});

app.get('/users/restore', (_request, response) => {
	response.render('users/restoreUser', { users: [] });
});

app.listen(port, () => {
	console.log(`Frontend ejecutándose en http://localhost:${port}`);
});
