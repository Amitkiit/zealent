import { Request, Response } from 'express';
import * as service from '../services/mylist.service';


// NOTE: we assume a mock auth middleware sets req.userId for integration tests.


export const add = async (req: Request, res: Response) => {
const userId = req.headers['x-user-id'] as string;
const { contentId, contentType } = req.body;
if (!userId) return res.status(401).json({ message: 'Unauthorized' });
if (!contentId || !contentType) return res.status(400).json({ message: 'contentId and contentType required' });
try {
const item = await service.addToMyList(userId, contentId, contentType);
return res.status(201).json(item);
} catch (err: any) {
if (err.message === 'DUPLICATE') return res.status(409).json({ message: 'Item already in My List' });
return res.status(500).json({ message: 'Internal error' });
}
};


export const remove = async (req: Request, res: Response) => {
const userId = req.headers['x-user-id'] as string;
const { itemId } = req.params; // here itemId is contentId
if (!userId) return res.status(401).json({ message: 'Unauthorized' });
const removed = await service.removeFromMyList(userId, itemId);
if (!removed) return res.status(404).json({ message: 'Item not found' });
return res.status(200).json({ message: 'Removed' });
};


export const list = async (req: Request, res: Response) => {
const userId = req.headers['x-user-id'] as string;
if (!userId) return res.status(401).json({ message: 'Unauthorized' });
const page = Math.max(1, Number(req.query.page || 1));
const limit = Math.min(100, Math.max(1, Number(req.query.limit || 20)));
const data = await service.listMyItems(userId, page, limit);
res.json(data);
};