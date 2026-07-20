const express = require('express');
const App = express();
const PORT = 3000;
App.use(express.json());
App.use(express.urlencoded(
    { extended: false

}));

App.listen(PORT, () => {
    console.log(`server started on port 3000`);
})