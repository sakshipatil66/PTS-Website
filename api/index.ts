import type { Request, Response } from "express";
import { createApp } from "../server.js";

export default async function handler(req: Request, res: Response): Promise<void> {
  const app = await createApp();
  await new Promise<void>((resolve) => {
    const done = () => resolve();
    res.once("finish", done);
    res.once("close", done);
    app(req, res);
  });
}
