const express = require('express');
const app = express();

const PORT=process.env.PORT || 4000;
app.get("/", (req,res)=>{
    res.send(`This is running on port ${PORT}`);
});

app.listen(PORT,()=>{
    console.log(`Server running at port ${PORT}`);
});

