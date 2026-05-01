const sequelize = require('../common/database');
const defineSlide = require('../common/models/Slide');
const Slide = defineSlide(sequelize);
const Ajv = require('ajv');
const ajv = new Ajv();
const schema = {
    type: 'object',
    required: ['data'],
    properties: {
        data: { type: 'object' },
    }
};

const validate = ajv.compile(schema);

exports.store = async (req, res) => {
    try {
        if (!validate(req.body)) {
            return res.status(400).json({ error: 'Invalid input', details: validate.errors });
        }

        const { data, order } = req.body;
        const slide = await Slide.create({
            data,
            order
        });

        res.status(201).json({
            success: true,
            slide: { id: slide.id, presentation_id: slide.presentation_id, data: slide.data, order: slide.order }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            err: error.message
        });
    }
}

exports.get = async (req, res) => {
    const slide = await Slide.findByPK(req.slide.slideId);
    if (!slide) return res.status(404).json({ error: 'Slide not found' });
    return res.json({ success: true, data: slide });
}

exports.all = async (req, res) => {
    const slides = await Slide.findAll();
    res.json({ success: true, data: slides });
}

exports.update = async (req, res) => {
    const { id } = req.params;
    const { data, order } = req.body;
    const slide = await Slide.findByPK(id);
    if (!slide) return res.status(404).json({ error: 'Slide not found' });
    try {
        slide.data = data;
        slide.order = order;
        await slide.save();
        res.status(201).json({ success: true, slide: { id: slide.id, presentation_id: slide.presentation_id, data: slide.data, order: slide.order } });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
}

exports.delete = async (req, res) => {
    const { id } = req.params;
    const slide = await Slide.findByPK(id);
    if (!slide) return res.status(404).json({ error: 'Slide not found' });
    slide.destroy();
    res.status(200).json({ success: true, message: 'Slide is deleted' });
}