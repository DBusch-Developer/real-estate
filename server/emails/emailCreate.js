import emailModel from "./emailModel.js";

const emailCreate = async (req, res) => {
  const { toEmail, fromEmail, fullName, message } = req.body;
  // Validation goes here
  const emails = await emailModel.create({
    toEmail,
    fromEmail,
    fullName,
    message,
  });
  console.log("emails", emails);
  res.status(200).json({ success: true, emails: emails });
};

export default emailCreate;
