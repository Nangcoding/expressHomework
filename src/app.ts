import express, { NextFunction, Request, Response } from "express";

const productRouter = require("./routes/productRoutes");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (_req: Request, res: Response) => {
  res.status(200).json({
    message: "Welcome to the Home Page",
  });
});

app.use("/products", productRouter);
app.use("/api/products", productRouter);

app.use(
  (err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error(err.stack);
    res.status(500).json({
      message: err.message || "Internal Server Error",
    });
  }
);

export default app;
