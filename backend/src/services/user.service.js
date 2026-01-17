import bcrypt from 'bcryptjs';
import { UserModel } from '../models/user.model.js';


const UserService = {
  async register({ email, password, full_name, location, disciplines, bio }) {
    if (!email || !password || !full_name) {
      throw new Error('Faltan datos obligatorios: email, password y full_name.');
    }

    const existing = await UserModel.findByEmail(email);
    if (existing) {
      throw new Error('El email ya está registrado.');
    }

    const password_hash = await bcrypt.hash(password, 10);

    const userId = await UserModel.create({
      email,
      password_hash,
      full_name,
      location,
      disciplines,
      bio
    });

    const created = await UserModel.findById(userId);

    return {
      id: created.id,
      email: created.email,
      full_name: created.full_name,
      location: created.location,
      disciplines: created.disciplines,
      bio: created.bio,
      created_at: created.created_at,
      updated_at: created.updated_at
    };
  },

  async login({ email, password }) {
    if (!email || !password) {
      throw new Error('Email y password son obligatorios.');
    }

    const user = await UserModel.findByEmail(email);
    if (!user) {
      throw new Error('Credenciales inválidas.');
    }

    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) {
      throw new Error('Credenciales inválidas.');
    }

    return {
      id: user.id,
      email: user.email,
      full_name: user.full_name,
      location: user.location,
      disciplines: user.disciplines,
      bio: user.bio
    };
  }
};

export default UserService;
