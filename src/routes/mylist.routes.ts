import { Router } from 'express';
import * as ctrl from '../controllers/mylist.controller';


const router = Router();
router.post('/', ctrl.add); // body: { contentId, contentType }
router.delete('/:itemId', ctrl.remove);
router.get('/', ctrl.list);


export default router;