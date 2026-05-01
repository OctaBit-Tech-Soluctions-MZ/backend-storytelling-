const router = require('express').Router();
const SlideController = require('./controller');
const { check } = require('../common/middlewares/IsAuthenticated');

router.get('/all', check, SlideController.all);
router.get('/:id', check, SlideController.get);
router.post('/', check, SlideController.store);
router.put('/:id', check, SlideController.update);
router.delete('/:id', check, SlideController.delete);

module.exports = router;