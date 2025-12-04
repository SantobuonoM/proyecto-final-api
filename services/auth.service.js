import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const MOCK_USER = {
  id: "admin-1",
  email: "admin@techlab.com",
  password: "password123",
};

export async function authenticate(email, password) {
  if (email === MOCK_USER.email && password === MOCK_USER.password) {
    const payload = { sub: MOCK_USER.id, email: MOCK_USER.email };
    const token = jwt.sign(payload, process.env.JWT_SECRET || "password123", {
      expiresIn: "8h",
    });
    return token;
  }
  return null;
}
