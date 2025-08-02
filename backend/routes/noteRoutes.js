import express from 'express'
import auth from '../middleware/auth.js'
import { AllNotes, AddNotes, EditNote, DeleteNote } from '../controllers/noteController.js'

const router = express.Router()

router.get('/', auth, AllNotes)
router.post('/', auth, AddNotes)
router.put('/:id', auth, EditNote)
router.delete('/:id', auth, DeleteNote)

export default router