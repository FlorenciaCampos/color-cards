import UserService from '../services/user.service.js';


    export const register = async (req, res) => {
        try {
        const { email, password } = req.body;
    
        if (!email || !password) {
            return res.status(400).json({
            error: 'Email y contraseña son obligatorios'
            });
        }
        const user = await UserService.register(req.body);
        res.status(201).json(user);
        } catch (error) {
        res.status(400).json({
            error: error.message
        });
        }
    };
    
    /**
 * =========================
 * LOGIN DE USUARIO
 * =========================
 */
    export const login = async (req, res) => {
        try {
          const { email, password } = req.body;
      
          if (!email || !password) {
            return res.status(400).json({
              error: 'Email y contraseña son obligatorios'
            });
          }
        const user = await UserService.login({ email, password });
        res.status(200).json(user);
        } catch (error) {
            res.status(401).json({
              error: error.message
            });
          }
        };