import { getDemoData } from "../services/demoService.js";

export async function demoHandler(req, res) {
  const payload = await getDemoData();
  res.json(payload);
}
