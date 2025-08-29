import questionModel from "./questionModel.js";

const questionCreate = async (req, res) => {
  const { fullName, email, phone, question, address } = req.body;
  // Validation goes here
  const questions = await questionModel.create({
    fullName,
    email,
    phone,
    question,
    address,
  });
  console.log("questions", questions);
  res.status(200).json({ success: true, questions: questions });
};

export default questionCreate;
