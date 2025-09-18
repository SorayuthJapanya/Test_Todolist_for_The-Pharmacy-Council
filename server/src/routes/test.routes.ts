import { Router } from "express";

const testRoutes = Router();

testRoutes.get("/test", (req, res) => {
  res.status(200).json({
    message: "API is live",
    status: "OK",
    version: "1.0.0",
    timeStamp: new Date().toISOString(),
  });
});

export default testRoutes
