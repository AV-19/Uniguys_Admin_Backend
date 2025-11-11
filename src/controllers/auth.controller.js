import jwt from "jsonwebtoken";
import { Admin } from "../models/Admin.js";

const sign = (admin) =>
  jwt.sign({ id: admin._id, role: "admin", email: admin.email }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

export async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ success: false, message: "email & password required" });

  const admin = await Admin.findOne({ email }).select("+password");
  if (!admin) return res.status(401).json({ success: false, message: "Invalid credentials" });

  const ok = await admin.comparePassword(password);
  if (!ok) return res.status(401).json({ success: false, message: "Invalid credentials" });

  const token = sign(admin);
  res
    .cookie("token", token, {
      httpOnly: true,
      secure: false,          // localhost ke liye false
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    })
    .json({
      success: true,
      message: "Logged in",
      token,
      user: { id: admin._id, email: admin.email, name: admin.name, role: "admin" },
    });
}

export async function me(req, res) {
  const admin = await Admin.findById(req.user.id).select("-password");
  if (!admin) return res.status(404).json({ success: false, message: "Admin not found" });
  res.json({ success: true, user: admin });
}
