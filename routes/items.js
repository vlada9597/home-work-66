import express from 'express';
import {
  getItems,
  addItem,
  addManyItems,
  updateItem,
  updateManyItems,
  replaceItem,
  deleteItem,
  deleteManyItems
} from '../controllers/itemsController.js';

const router = express.Router();

router.get('/', getItems);
router.post('/add', addItem);
router.post('/add-many', addManyItems);
router.put('/update', updateItem);
router.put('/update-many', updateManyItems);
router.put('/replace', replaceItem);
router.delete('/delete', deleteItem);
router.delete('/delete-many', deleteManyItems);

export default router;
