import express from 'express';
import { createGuard } from '../src';
import { z } from 'zod';

const app = express();
const guard = createGuard({
  debug: true,
  validationErrorStatus: 422,
});

app.use(express.json());

// Sample schemas
const createUserSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  age: z.number().min(18, "Age must be at least 18 years").optional(),
});

app.post('/users', 
  guard.validate({ body: createUserSchema }),
  (req, res) => {
    res.json({
      success: true,
      message: "User created successfully",
      data: req.body
    });
  }
);

// Error handler should always be last
app.use(guard.errorHandler());

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Express-Guard Demo running on http://localhost:${PORT}`);
  console.log(`Test: POST /users`);
});