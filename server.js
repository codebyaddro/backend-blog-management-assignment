const express = require("express");
const blogRoutes = require("./routes/blogRoutes");
const notFound = require("./middlewares/notFound");
const { PORT } = require("./config/server");

const app = express();
app.use(express.json());
app.use("/api/blogs", blogRoutes);
app.use(notFound);

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});


// thing i can improve in this code ?