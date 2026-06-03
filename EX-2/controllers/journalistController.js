import { journalists } from "../models/data.js";


 const getAllJournalists = (req, res) => {
  res.status(200).json(journalists);
};


export const getJournalistById = (req, res) => {
  const journalist = journalists.find((j) => j.id === parseInt(req.params.id));
  if (!journalist) return res.status(404).json({ error: "Journalist not found" });
  res.status(200).json(journalist);
};


export const createJournalist = (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: "name and email are required" });
  }
  const newJournalist = {
    id: journalists.length + 1,
    name,
    email,
  };
  journalists.push(newJournalist);
  res.status(201).json(newJournalist);
};


export const updateJournalist = (req, res) => {
  const index = journalists.findIndex((j) => j.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Journalist not found" });
  journalists[index] = { ...journalists[index], ...req.body };
  res.status(200).json(journalists[index]);
};

export const deleteJournalist = (req, res) => {
  const index = journalists.findIndex((j) => j.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Journalist not found" });
  journalists.splice(index, 1);
  res.status(204).send();
};

export {
  getAllJournalists,
  getJournalistById,
  createJournalist,
  updateJournalist,
  deleteJournalist
}