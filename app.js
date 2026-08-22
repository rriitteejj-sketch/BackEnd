//Importation Biblio
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

const http = require('http'); //Importation du module HTTP pour créer un serveur HTTP

require('dotenv').config(); //Importation du module dotenv pour charger les variables d'environnement depuis le fichier .env  

const { connectToMongoDB } = require('./config/mongo.connection'); //Importation de la fonction de connexion à MongoDB

//Imporation des routes
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users.routes');

//Création de l'application
var app = express();

// view engine setup
//app.set('views', path.join(__dirname, 'views'));
//app.set('view engine', 'jade');

app.use(logger('dev')); //Middlware pour le logging des requêtes HTTP(200,404,500..)
app.use(express.json()); //Middlware pour parser le body des requêtes HTTP en JSON
app.use(express.urlencoded({ extended: false }));//Middlware pour parser le body des requêtes HTTP en URL-encoded
app.use(cookieParser()); //Middlware pour parser les cookies des requêtes HTTP
app.use(express.static(path.join(__dirname, 'public'))); //Middlware pour servir les fichiers statiques (CSS, JS, images) depuis le dossier public

//Définition des routes
app.use('/', indexRouter);
app.use('/users.routes', usersRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});
module.exports = app; 

const serveur = http.createServer(app); //Création du serveur HTTP avec l'application Express

serveur.listen(3000, () => { //Le serveur écoute sur le port 3000
  connectToMongoDB(); //Connexion à MongoDB
  console.log('Serveur démarré sur le port 3000');
}); 
