export const generateReference = (length: number = 8) => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let ref = "";
  for (let i = 0; i < length; i++) {
    ref += chars[Math.floor(Math.random() * chars.length)];
  }
  return ref;
};
