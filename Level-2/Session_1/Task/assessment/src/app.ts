import express, { Application } from "express";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./docs/swagger";
import { logger } from "./middleware/logger";
import authRouter from "./routes/auth.routes";
import treasureRouter from "./routes/treasure.routes";

const app: Application = express();

app.use(express.json());
app.use(logger)
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "OK",
    })
})

app.use('/auth',authRouter)
app.use('/treasure',treasureRouter)
// TODO: mount swagger UI on "/api-docs"

export default app;
