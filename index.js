const express = require('express');
const App = express();
const PORT = 3000;
const db = require('./models');
App.use(express.json());
App.use(express.urlencoded(
    { extended: false

}));

App.listen(PORT, () => {
    console.log(`server started on port 3000`);
})

db.sequelize.sync()
    .then((result) => {
        App.listen(3000, () => {
            console.log('server started');
        })
    })
    .catch((err) => {
        console.log(err);
    })