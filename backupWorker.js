export const backupDatabase = async (onProgress) => {
  const totalRecords = 1000;

  for (let i = 1; i <= totalRecords; i++) {

    await new Promise(resolve =>
      setTimeout(resolve, 10)
    );

    const percentage =
      Math.floor((i / totalRecords) * 100);

    onProgress(percentage);
  }

  return true;
};