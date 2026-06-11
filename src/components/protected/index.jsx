import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { auth } from "../../firebase";
import { toast } from "react-toastify";
import PageLoader from "../loader/page-loader";

const Protected = () => {
  //Oturumu açık olan kullanıcının state'i
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    //Oturum verisine abone ol
    const unsub = onAuthStateChanged(auth, (activeUser) => setUser(activeUser));

    //Kullanıcı sayfadan ayrılınca aboneliği sonlandır
    return () => unsub();
  }, []);

  //Oturum verisi gelene kadar loader bas
  if (user === undefined) return <PageLoader />;

  // Kullanıcının oturumu kapalıysa veya emaili doğrulanmamışsa logine yönlendir
  if (user === null || user.emailVerified === false) {
    if (user && user.emailVerified === false)
      toast.info("Mailinizi doğrulayın");
    //Anasayfaya yönlendir
    return <Navigate to="/" replace />;
  }

  //Kullanıcının oturum açıksa sayfayı göster
  return <Outlet context={user} />;
};

export default Protected;
