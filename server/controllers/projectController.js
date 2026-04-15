import { Project } from '../models/Project.js';

export async function getProjects(_req, res) {
  const projects = await Project.find().sort({ createdAt: -1 });
  res.json(projects);
}

export async function createProject(req, res) {
  const created = await Project.create(req.body);
  res.status(201).json(created);
}

export async function updateProject(req, res) {
  const updated = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
}

export async function deleteProject(req, res) {
  await Project.findByIdAndDelete(req.params.id);
  res.status(204).send();
}
