import jwt from 'jsonwebtoken';

const generateToken = (user) => {
    const secret = process.env.JWT_SECRET;

    if (!secret) {
        throw new Error('JWT_SECRET não encontrada nas variáveis de ambiente');
    }

    if (!user) {
        throw new Error('Dados do usuário são necessários para gerar o token');
    }

    const payload = {
        sub: user.username, // 👈 usamos username como identificador
        username: user.username,
        role: user.role
    };

    return jwt.sign(payload, secret, { expiresIn: '1h', algorithm: 'HS256' });
}

export default generateToken;