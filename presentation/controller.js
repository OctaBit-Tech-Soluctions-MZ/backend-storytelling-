const sequelize = require('../common/database');
const definePresentation = require('../common/models/Presentation');
const Presentation = definePresentation(sequelize);
const Ajv = require('ajv');
const ajv = new Ajv();
const schema = {
    type: 'object',
    required: ['name'],
    properties: {
        name: { type: 'string', minLength: 3 },
    }
};

const validate = ajv.compile(schema);

exports.get = async (req, res) => {
    const presentation = await Presentation.findByPk(req.presentation.presentationId);
    if (!presentation) return res.status(404).json({ success: false, error: 'Presentation not found' });
    res.json({ success: true, data: presentation });
}

exports.all = async (req, res) => {
    const presentations = await Presentation.findAll();
    res.json({ success: true, data: presentations });
}

exports.store = async (req, res) => {
    try {
        if (!validate(req.body))
            return res.status(400).json({ error: 'Invalid input', details: validate.errors });
        const { name } = req.body;
        const presentation = await Presentation.create({
            name,
        });

        res.status(201).json({ success: true, presentation: { id: presentation.id, name: presentation.name } })
    } catch (error) {
        res.status(500).json({ success: false, error: error.message })
    }
}

exports.update = async (req, res) => {
    try {
        if (!validate(req.body))
            return res.status(400).json({ error: 'Invalid input', details: validate.erros });
        const { id } = req.params;
        const { name } = req.body;
        const presentation = await Presentation.findByPk(id);
        if (!presentation) return res.status(404).json({ success: false, error: 'Presentation not found' });
        presentation.name = name;
        await presentation.save();
        res.status(201).json({ success: true, presentation: { id: presentation.id, name: presentation.name } })
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
}

exports.delete = async (req, res) => {
    const { id } = req.params;
    const presentation = await Presentation.findByPk(id);
    if (!presentation) return res.status(404).json({ success: false, error: 'Presentation not found' });
    presentation.destroy();
    res.status(200).json({ success: true, message: 'Presentation is deleted' });
}