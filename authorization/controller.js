const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const sequelize = require('../common/database');
const defineUser = require('../common/models/User');
const User = defineUser(sequelize);

const encryptPassword = (password) =>
    crypto.createHash('sha256').update(password).digest('hex');

const generateAccessToken = (username, userId) =>
    jwt.sign({ email, userId }, process.env.JWT_SECRET, { expiresIn: '24h' });

const Ajv = require('ajv');
const ajv = new Ajv();
const schema = {
    type: 'object',
    required: ['name', 'email', 'password'],
    properties: {
        name: { type: 'string', minLength: 3 },
        email: { type: 'string' },
        password: { type: 'string', minLength: 6 }
    }
};

const validate = ajv.compile(schema);

exports.register = async (req, res) => {
    try {
        if (!validate(req.body)) {
            return res.status(400).json({ error: 'Invalid input', details: validate.errors });
        }
        const { email, password, name } = req.body;
        const encryptedPassword = encryptPassword(password);
        const user = await User.create({
            email,
            password: encryptedPassword,
            name
        });
        const accessToken = generateAccessToken(email, user.id);
        res.status(201).json({
            success: true,
            user: { id: user.id, name: user.name, email: user.email },
            token: accessToken
        });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
}

exports.login = async (req, res) => {
    const { email, password } = req.body;
    const encrypted = encryptPassword(password);
    const user = await User.findOne({ where: { email } });

    if (!user || user.password !== encrypted)
        return res.status(401).json({ error: 'Invalid credentials' });
    const token = generateAccessToken(email, user.id);

    res.cookie('token', token, {
        httpOnly: true,       // impede acesso via JS
        secure: false,        // true se for HTTPS (produção)
        sameSite: 'Strict',   // prevenção CSRF
        maxAge: 1000 * 60 * 60 // expira em 1 hora, por exemplo
    });
    res.json({ success: true, user, token });
}

exports.forgot = async (req, res) => {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: 'Usuário não encontrado' });
    // gerar token
    const token = crypto.randomBytes(32).toString('hex');
    user.resetToken = token;
    user.resetTokenExpire = Date.now() + 3600000; // 1 hora
    await user.save();
    const resetLink = process.env.APP_URL + `/reset-password/${token}`;
    // aqui você envia email
    console.log(resetLink);
    res.json({ message: 'Link enviado para o email' });
}

exports.recover = async (req, res) => {
    const { token } = req.params;
    const { password } = req.body;
    const user = await User.findOne({
        resetToken: token,
        resetTokenExpire: { $gt: Date.now() }
    });
    if (!user) {
        return res.status(400).json({ message: 'Token inválido ou expirado' });
    }
    // hash da nova senha
    const hashedPassword = encryptPassword(password);
    user.password = hashedPassword;
    user.resetToken = null;
    user.resetTokenExpire = null;
    await user.save();
    res.json({ message: 'Senha atualizada com sucesso' });
}