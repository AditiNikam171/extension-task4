router.post("/login", async (req,res)=>{
  const user = await User.findOne({email:req.body.email});

  if(!user) return res.status(400).send("User not found");

  const match = await bcrypt.compare(req.body.password,user.password);
  if(!match) return res.status(400).send("Invalid password");

  const token = jwt.sign({id:user._id},"secret");
  res.json({token});
});
