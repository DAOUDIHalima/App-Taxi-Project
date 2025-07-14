import express from "express";

const router = express.Router();

router.get("/login", (req, res) => {

});

router.get("/register", (req, res) => {
 
});

router.get("/logout", (req, res) => {
  // Logic to get user logout
  res.send("Logout endpoint");
});

export default router;