"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.list = exports.remove = exports.add = void 0;
const service = __importStar(require("../services/mylist.service"));
// NOTE: we assume a mock auth middleware sets req.userId for integration tests.
const add = async (req, res) => {
    const userId = req.headers['x-user-id'];
    const { contentId, contentType } = req.body;
    if (!userId)
        return res.status(401).json({ message: 'Unauthorized' });
    if (!contentId || !contentType)
        return res.status(400).json({ message: 'contentId and contentType required' });
    try {
        const item = await service.addToMyList(userId, contentId, contentType);
        return res.status(201).json(item);
    }
    catch (err) {
        if (err.message === 'DUPLICATE')
            return res.status(409).json({ message: 'Item already in My List' });
        return res.status(500).json({ message: 'Internal error' });
    }
};
exports.add = add;
const remove = async (req, res) => {
    const userId = req.headers['x-user-id'];
    const { itemId } = req.params; // here itemId is contentId
    if (!userId)
        return res.status(401).json({ message: 'Unauthorized' });
    const removed = await service.removeFromMyList(userId, itemId);
    if (!removed)
        return res.status(404).json({ message: 'Item not found' });
    return res.status(200).json({ message: 'Removed' });
};
exports.remove = remove;
const list = async (req, res) => {
    const userId = req.headers['x-user-id'];
    if (!userId)
        return res.status(401).json({ message: 'Unauthorized' });
    const page = Math.max(1, Number(req.query.page || 1));
    const limit = Math.min(100, Math.max(1, Number(req.query.limit || 20)));
    const data = await service.listMyItems(userId, page, limit);
    res.json(data);
};
exports.list = list;
//# sourceMappingURL=mylist.controller.js.map