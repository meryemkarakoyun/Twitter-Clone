import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { storage } from ".";
import { v4 } from "uuid";

const uploadFile = async (file) => {
  if (!file) return null;

  if (!file.type.startsWith("image")) {
    throw new Error("Medya tipi desteklenmiyor");
  }
  if (file.size > 3000000) {
    throw new Error("Medya boyutu sınırı aşıyor(3mb)");
  }

  const imageRef = ref(storage, `post-images/${v4()}${file.name}`);

  await uploadBytes(imageRef, file);

  const url = await getDownloadURL(imageRef);

  return url;
};

export default uploadFile;
