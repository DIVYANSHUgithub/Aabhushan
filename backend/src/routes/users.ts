import { Router, Response } from 'express';
import { authenticateToken, AuthRequest } from '../middleware/auth';
import { getDatabase } from '../config/database';

const router = Router();

// Get user profile (protected route)
router.get('/profile', authenticateToken, (req: AuthRequest, res: Response) => {
  try {
    const db = getDatabase();
    
    db.get('SELECT id, email, name, created_at FROM users WHERE id = ?', [req.user!.id], (err, user) => {
      if (err) {
        return res.status(500).json({
          success: false,
          error: { message: 'Database error' }
        });
      }

      if (!user) {
        return res.status(404).json({
          success: false,
          error: { message: 'User not found' }
        });
      }

      res.json({
        success: true,
        data: { user }
      });
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { message: 'Server error' }
    });
  }
});

export default router; 