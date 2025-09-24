export const scanBuffer = async (buffer) => {
  // TODO: i will integrate real AV (clamd) later. For now, always clean.
  return { clean: true, reason: null };
};
