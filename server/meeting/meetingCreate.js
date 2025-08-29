import meetingModel from "./meetingModel.js";

const meetingCreate = async (req, res) => {
  const { fullName, email, date, time, comments } = req.body;
  // Validation goes here
  const meetings = await meetingModel.create({
    fullName, email, date, time, comments
  });
  console.log("meetings", meetings);
  res.status(200).json({ success: true, meetings: meetings });
};

export default meetingCreate;