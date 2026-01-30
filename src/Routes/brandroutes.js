import express from 'express';
import { addBrand, deletebrandmodel, GetAllbrandmodel, GetbrandmodelByID } from '../controller/brandController.js';
const brandRouter = express.Router()

brandRouter.post('/', addBrand);
brandRouter.get('/',GetAllbrandmodel);
brandRouter.get('/:id',GetbrandmodelByID);
brandRouter.delete('/',deletebrandmodel)





export default brandRouter;