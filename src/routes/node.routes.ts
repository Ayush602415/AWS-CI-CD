import { Router } from "express";
import { NodeModel } from "../models/node.model.js";

export const nodeRouter = Router();

nodeRouter.post("/", async (req, res, next) => {
    try {
        const node = await NodeModel.create(req.body);
        res.status(201).json(node);
    } catch (error) {
        next(error);
    }
});

nodeRouter.get("/", async (_req, res, next) => {
    try {
        const nodes = await NodeModel.find();
        res.json(nodes);
    } catch (error) {
        next(error);
    }
});

nodeRouter.get("/:id", async (req, res, next) => {
    try {
        const node = await NodeModel.findById(req.params.id);
        if (!node) {
            res.status(404).json({ message: "Node not found" });
            return;
        }
        res.json(node);
    } catch (error) {
        next(error);
    }
});

nodeRouter.put("/:id", async (req, res, next) => {
    try {
        const node = await NodeModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!node) {
            res.status(404).json({ message: "Node not found" });
            return;
        }
        res.json(node);
    } catch (error) {
        next(error);
    }
});

nodeRouter.patch("/:id", async (req, res, next) => {
    try {
        const node = await NodeModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!node) {
            res.status(404).json({ message: "Node not found" });
            return;
        }
        res.json(node);
    } catch (error) {
        next(error);
    }
});

nodeRouter.delete("/:id", async (req, res, next) => {
    try {
        const node = await NodeModel.findByIdAndDelete(req.params.id);
        if (!node) {
            res.status(404).json({ message: "Node not found" });
            return;
        }
        res.status(204).send();
    } catch (error) {
        next(error);
    }
});
