import jwt from "jsonwebtoken";

const experiment1 = async () => {
  const payload = { userId: 123, username: "Alex" };
  const secret = "HackMyFuture";
  const token = jwt.sign(payload, secret);
  console.log(token);
};

const experiment2 = async () => {
  const payload = { userId: 123, username: "Alex" };
  const token1 = jwt.sign(payload, "fgjfldksdegjp4w");
  const token2 = jwt.sign(payload, "addcavaawewwef");
  console.log(token1, token2);
  const encode1 = jwt.verify(token1, "fgjfldksdegjp4w");
  const encode2 = jwt.verify(token2, "addcavaawewwef");
  console.log(encode1, encode2);
};

const experiment3 = async () => {
  const token = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjk5OSwidXNlcm5hbWUiOiJCb2IiLCJpYXQiOjE3NTUwOTc1ODN9.ioN3ccbmfyTnnPT0uc54wvsVtoOXqYNkwLytF8XI5ac`;
  const encoded = jwt.verify(token, "hackmyfuture");
  console.log(encoded);
};

const main = async () => {
  console.log("Experiment 1:");
  await experiment1();

  console.log("\nExperiment 2:");
  await experiment2();

  console.log("\nExperiment 3:");
  await experiment3();
};

main().catch(console.error);
