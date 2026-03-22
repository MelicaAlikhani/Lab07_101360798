var express = require('express');
var router = express.Router();
var bodyParser = require('body-parser');

var jsonParser = bodyParser.json();

var urlencodedParser = bodyParser.urlencoded({ extended: false });

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

/* POST route */
router.post('/', urlencodedParser, function(req, res) {
  console.log(req.body);
  res.send('POST received!');
});

module.exports = router;