const router = require("express").Router();
const Activity = require("../models/Activity");
const auth = require("../middleware/authMiddleware");

router.post("/save", auth, async (req,res)=>{
  const {site,timeSpent} = req.body;
  await Activity.create({userId:req.userId,site,timeSpent});
  res.send("Saved");
});

router.get("/report", auth, async (req,res)=>{
  const today = new Date();
  today.setHours(0,0,0,0);

  const data = await Activity.find({
    userId:req.userId,
    date:{$gte:today}
  });

  res.json(data);
});

module.exports = router;
