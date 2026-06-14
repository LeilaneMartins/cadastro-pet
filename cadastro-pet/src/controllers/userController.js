import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import Joi from 'joi';
import dotenv from 'dotenv';

import {
  addUserModel,
  findByEmail,
  getUsersModel,
} from '../models/userModel.js';

dotenv.config();

const saltRounds = 10;

const passwordRegex =
  /^(?=.*[0-9])(?=.*[!@#$%^&*()_+={}\[\]:;"'<,>.?/|~`]).{5,}$/;

const schema = Joi.object({
  email: Joi.string()
    .email({ tlds: { allow: false } })
    .required()
    .messages({
      'string.email': 'O e-mail fornecido não é válido.',
      'any.required': 'O e-mail é obrigatório.',
    }),
  password: Joi.string().min(5).required().regex(passwordRegex).messages({
    'string.min': 'A senha deve ter no mínimo 5 caracteres.',
    'any.required': 'A senha é obrigatória.',
    'string.regex.base':
      'A senha deve incluir pelo menos um número e um símbolo.',
  }),
  role: Joi.string().valid('user', 'admin').required(),
});

const authSchema = Joi.object({
  email: Joi.string()
    .email({ tlds: { allow: false } })
    .required(),
  password: Joi.string().min(5).required(),
});

export const addUser = async (req, res) => {
  console.log('[add user controller]');

  const { error, value } = schema.validate(req.body);

  if (error) {
    return res.status(400).json({
      status: 'error',
      code: 400,
      message: error.details[0].message,
    });
  }

  try {
    const hashedPassword = await bcrypt.hash(value.password, saltRounds);

    const userTosave = {
      ...value,
      role: req.body.role || 'user',
      password: hashedPassword,
      date: new Date(),
    };

    const addedUser = await addUserModel(userTosave);

    return res.status(201).json({
      status: 'success',
      code: 201,
      message: 'Usuário cadastrado com sucesso.',
      data: [addedUser],
    });
  } catch (error) {
    return res.status(500).json({
      status: 'error',
      code: 500,
      message: 'Erro interno ao adicionar usuário.',
      error: error.message,
    });
  }
};

export const authUser = async (req, res) => {
  console.log('[auth user controller]');

  const { error, value } = authSchema.validate(req.body);

  if (error) {
    return res.status(400).json({
      status: 'error',
      code: 400,
      message: 'E-mail ou senha incorretas',
    });
  }

  try {
    const user = await findByEmail(value.email);

    if (!user || !(await bcrypt.compare(value.password, user.password))) {
      return res.status(401).json({
        status: 'error',
        code: 401,
        message: 'E-mail ou senha incorretos.',
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role || 'user',
      },
      process.env.JWT_SECRET,
      { expiresIn: '1h' },
    );

    return res.status(200).json({
      status: 'success',
      code: 200,
      message: 'Autenticação bem sucedida.',
      token,
      data: {
        id: user.id,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.log('[auth user error]', error);
    return res.status(500).json({
      status: 'error',
      code: 500,
      message: 'Erro interno ao autenticar usuário.',
      error: error.message,
    });
  }
};

export const getUsers = async (req, res) => {
  console.log('[Users Controller] getUsers');
  try {
    const users = await getUsersModel();

    if (!users || users.length === 0) {
      return res.status(200).json({
        status: 'success',
        message: 'Nenhum usuário encontrado.',
        data: [],
      });
    }

    console.log(`[Users controller: Encontrados ${users.length} usuários]`);

    return res.status(200).json({
      status: 'success',
      data: users,
    });
  } catch (error) {
    console.error(`[Users Controller Error] ${error.message}`);
    return res.status(500).json({
      status: 'error',
      message: 'Ocorreu um erro ao buscar os usuários.',
    });
  }
};
