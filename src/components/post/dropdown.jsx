import { deleteDoc, doc } from "firebase/firestore";
import { auth, db } from "../../firebase";
import { FaEdit, FaTrash } from "react-icons/fa";
import { toast } from "react-toastify";
import { useRef, useState } from "react";
import EditModal from "../modal/edit-modal";
import deleteFromStorage from "../../firebase/deleteFile";

const Dropdown = ({ tweet }) => {
  const [isOpen, setIsOpen] = useState(false);
  // const checkboxRef = useRef();

  const isOwn = tweet.user.id === auth.currentUser.uid;

  const handleDelete = async () => {
    if (!confirm("Silmek istediğinizden emin misiniz?")) return;

    try {
      if (tweet.content.image) {
        await deleteFromStorage(tweet.content.image);
      }

      const docRef = doc(db, "tweets", tweet.id);

      await deleteDoc(docRef);
      // console.log(checkboxRef);

      // checkboxRef.current.checked = false;
      toast.info("Tweet kaldırıldı");
    } catch (error) {
      console.log(error);
      toast.error("İşlem başarısız");
    }
  };

  if (!isOwn) return;
  return (
    <>
      <label className="popup z-99">
        <input type="checkbox" />
        <div className="burger" tabIndex="0">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <nav className="popup-window">
          <legend>Eylemler</legend>
          <ul>
            <li>
              <button onClick={() => setIsOpen(true)}>
                <FaEdit />
                <span>Düzenle</span>
              </button>
            </li>
            <hr />
            <li>
              <button onClick={handleDelete}>
                <FaTrash />
                <span>Sil</span>
              </button>
            </li>
          </ul>
        </nav>
      </label>

      <EditModal isOpen={isOpen} close={() => setIsOpen(false)} tweet={tweet} />
    </>
  );
};

export default Dropdown;
