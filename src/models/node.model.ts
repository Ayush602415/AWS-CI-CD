import mongoose, { Document, Schema } from "mongoose";

export interface INode {
    name?: string;
    hostname?: string;
    ipAddress?: string;
    role?: string;
    status?: "active" | "inactive" | "pending";
    metadata?: Record<string, unknown>;
}

export interface INodeDocument extends INode, Document {}

const nodeSchema = new Schema<INodeDocument>(
    {
        name: { type: String, trim: true },
        hostname: { type: String, trim: true },
        ipAddress: { type: String, trim: true },
        role: { type: String, trim: true, default: "worker" },
        status: {
            type: String,
            enum: ["active", "inactive", "pending"],
            default: "pending"
        },
        metadata: { type: Schema.Types.Mixed, default: {} }
    },
    { timestamps: true }
);

export const NodeModel =
    mongoose.models.Node || mongoose.model<INodeDocument>("Node", nodeSchema);
