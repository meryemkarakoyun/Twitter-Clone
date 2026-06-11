import { useEffect, useState } from "react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "../../firebase";
import Loader from "../loader";
import Post from "../post";

const PostList = () => {
  const [tweets, setTweets] = useState(undefined);

  useEffect(() => {
    //Koleksiyonun referansını al
    const collectionRef = collection(db, "tweets");

    const q = query(collectionRef, orderBy("createdAt", "desc"));

    const unsub = onSnapshot(q, (snapshot) => {
      const temp = [];

      snapshot.docs.forEach((doc) => {
        temp.push({ id: doc.id, ...doc.data() });
      });

      setTweets(temp);
    });

    return () => unsub();
  }, []);

  if (tweets === undefined) return <Loader designs="my-40" />;

  //Hiç tweet yoksa
  if (tweets?.length === 0)
    return (
      <div className="my-40 grid place-items-center">
        <p className="text-zinc-400">Henüz hiç tweet atılmadı</p>
      </div>
    );

  return tweets.map((tweet, key) => <Post key={key} tweet={tweet} />);
};

export default PostList;
