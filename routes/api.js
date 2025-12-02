import express from "express";
const router = express.Router();

// GET
router.get("/data", (req, res) => {
  res.json({ message: "GET request success", query: req.query });
});

// POST
router.post("/data", (req, res) => {
  res.json({ message: "POST request success", body: req.body });
});

// PUT
router.put("/data/:id", (req, res) => {
  res.json({
    message: "PUT request success",
    id: req.params.id,
    body: req.body,
  });
});

// PATCH
router.patch("/data/:id", (req, res) => {
  res.json({
    message: "PATCH request success",
    id: req.params.id,
    body: req.body,
  });
});

// DELETE
router.delete("/data/:id", (req, res) => {
  res.json({
    message: "DELETE request success",
    id: req.params.id,
  });
});

// HEAD
router.head("/check", (req, res) => {
  res.status(200).end();
});

// OPTIONS
router.options("/data", (req, res) => {
  res.set("Allow", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
  res.send();
});

export default router;
