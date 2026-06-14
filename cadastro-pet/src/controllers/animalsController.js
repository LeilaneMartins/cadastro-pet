import Joi from 'joi';

import {
  getAnimalsModel,
  getAnimalModel,
  addAnimalModel,
  updateAnimalModel,
  deleteAnimalModel,
} from '../models/animalsModel.js';

const schema = Joi.object().keys({
  nome: Joi.string().required().min(1).max(50),
  tutor: Joi.string().required().min(1).max(100),
  dataNascimento: Joi.date().required(),
  info: Joi.string().required().min(1).max(500),
  cpf: Joi.string().required().length(11),
  raca: Joi.string().required().min(1).max(50),
});

export const getAnimalsController = async (req, res, next) => {
  console.log('[Animals Controller] getAnimals');

  try {
    const animals = await getAnimalsModel();

    if (!animals || animals.length === 0) {
      return res.status(200).json({
        status: 'success',
        message: 'Nenhum animal encontrado.',
        data: [],
      });
    }

    console.log(`[Animals Controller: Encontrados ${animals.length} animais]`);

    return res.status(200).json({
      status: 'success',
      data: animals,
    });
  } catch (error) {
    console.error(`[Animals Controller Error] ${error.message}`);

    return res.status(500).json({
      status: 'error',
      message: 'Ocorreu um erro ao buscar os animais.',
    });
  }
};

export const getAnimalController = async (req, res, next) => {
  try {
    const id = req.params;

    const animal = await getAnimalModel(id);

    if (!animal || animal.length === 0) {
      return res.status(200).json({
        status: 'success',
        message: 'Nenhum animal encontrado.',
        data: [],
      });
    }

    return res.status(200).json({
      status: 'success',
      data: animal,
    });
  } catch (error) {
    console.error(`[Animals Controller Error] ${error.message}`);

    return res.status(500).json({
      status: 'error',
      message: 'Ocorreu um erro ao buscar o animal.',
    });
  }
};

export const addAnimalController = async (req, res, next) => {
  console.log('[Animals Controller] addAnimal');

  const { error } = schema.validate(req.body);

  if (error) {
    const validationMessage = `Erro de validação: campo ${error.details[0].context.key} obrigatório`;

    return res.status(400).json({
      status: 'error',
      code: 400,
      message: validationMessage,
    });
  }

  try {
    const { nome, tutor, dataNascimento, info, cpf, raca } = req.body;

    const newAnimal = await addAnimalModel({
      nome,
      tutor,
      dataNascimento,
      info,
      cpf,
      raca,
    });

    console.log('[Animals Controller: Animal criado com sucesso]');

    return res.status(201).json({
      status: 'success',
      message: 'Animal criado com sucesso.',
      data: newAnimal,
    });
  } catch (error) {
    console.error(`[Animals Controller Error] ${error.message}`);

    return res.status(500).json({
      status: 'error',
      message: 'Ocorreu um erro ao adicionar o animal.',
    });
  }
};

export const updateAnimalController = async (req, res, next) => {
  console.log('[Animals Controller] updateAnimal');

  const { id } = req.params;

  const { error } = schema.validate(req.body);

  if (error) {
    const validationMessage = `Erro de validação: campo ${error.details[0].context.key} obrigatório`;

    return res.status(400).json({
      status: 'error',
      code: 400,
      message: validationMessage,
    });
  }

  try {
    const { nome, tutor, dataNascimento, info, cpf, raca } = req.body;

    const updatedAnimal = await updateAnimalModel(id, {
      nome,
      tutor,
      dataNascimento,
      info,
      cpf,
      raca,
    });

    if (!updatedAnimal) {
      return res.status(404).json({
        status: 'error',
        message: 'Animal não encontrado.',
      });
    }

    console.log('[Animals Controller: Animal atualizado com sucesso]');

    return res.status(200).json({
      status: 'success',
      message: 'Animal atualizado com sucesso.',
      data: updatedAnimal,
    });
  } catch (error) {
    console.error(`[Animals Controller Error] ${error.message}`);

    return res.status(500).json({
      status: 'error',
      message: 'Ocorreu um erro ao atualizar o animal.',
    });
  }
};

export const deleteAnimalController = async (req, res, next) => {
  console.log('[Animals Controller] deleteAnimal');

  const { id } = req.params;

  try {
    const deletedAnimal = await deleteAnimalModel(id);

    if (!deletedAnimal) {
      return res.status(404).json({
        status: 'error',
        message: 'Animal não encontrado.',
      });
    }

    console.log('[Animals Controller: Animal removido com sucesso]');

    return res.status(200).json({
      status: 'success',
      message: 'Animal removido com sucesso.',
    });
  } catch (error) {
    console.error(`[Animals Controller Error] ${error.message}`);

    return res.status(500).json({
      status: 'error',
      message: 'Ocorreu um erro ao remover o animal.',
    });
  }
};
