const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
app.get('/', (req, res) => {
 res.send("Service instance running on port " + PORT);
});
38
app.listen(PORT, () => {
 console.log(`Service running on port ${PORT}`);
});