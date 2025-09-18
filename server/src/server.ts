import "dotenv/config";
import express from "express";
import { APP_ORIGIN, NODE_ENV, PORT } from "./constants/env";
import { connectDatabase } from "./config/db";
import morgan from "morgan";
import cors from "cors";
import cookieParser from "cookie-parser";
import compression from "compression";
import helmet from "helmet";
import bodyParser from "body-parser";
import limiter from "./libs/express-rate-limit";
import authRoutes from "./routes/auth.routes";
import testRoutes from "./routes/test.routes";
import taskRoutes from "./routes/task.routes";

const app = express();

app.use(express.json());
app.use(morgan("combined"));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(helmet());
app.use(limiter);
app.use(
  cors({
    origin: APP_ORIGIN,
    credentials: true,
  })
);
app.use(
  compression({
    threshold: 1024,
  })
);
(async () => {
  try {
    // Routes API
    app.use("/api/", testRoutes);
    app.use("/api/auth", authRoutes);
    app.use("/api/tasks", taskRoutes);

    app.listen(PORT, async () => {
      await connectDatabase();
      console.log(
        `Server is running on http://localhost:${PORT} in ${NODE_ENV} environment`
      );
    });
  } catch (error) {
    console.log("Failed to start the server: ", error);
    if (NODE_ENV === "production") {
      process.exit(1);
    }
  }
})();
