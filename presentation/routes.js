const router = require('express').Router();
const PresentationController = require('../presentation/controller');
const {check} = require('../common/middlewares/IsAuthenticated');

router.get('/all', check, PresentationController.all);
router.get('/:id', check, PresentationController.get);
router.post('/',check,PresentationController.store);
router.put('/:id', check, PresentationController.update);
router.delete('/:id', check, PresentationController.delete);

module.exports = router;