import { MdEdit } from "react-icons/md";
import getUserName from "../../utils/get-user-name";
import relativeTime from "dayjs/plugin/relativeTime";
import dayjs from "dayjs";
import "dayjs/locale/tr";

dayjs.extend(relativeTime);

const UserInfo = ({ tweet }) => {
  let date = tweet.createdAt?.toDate();

  date = dayjs(date).locale("tr").fromNow();

  return (
    <div className="flex flex-col min-w-0 overflow-hidden text-gray-400">
    
      <div className="flex items-center gap-2">
        <p className="text-white font-semibold truncate">{tweet.user.name}</p>
        {tweet.isEdited && (
          <div className="shrink-0 flex items-center gap-1 text-xs text-gray-400">
            <MdEdit />
            <span className="hidden md:inline">* düzenlendi</span>
          </div>
        )}
      </div>
      
      <div className="flex items-center gap-2 text-sm">
        <p className="truncate">{getUserName(tweet.user.name)}</p>
        <p className="text-xs shrink-0">{date}</p>
      </div>
    </div>
  );
};

export default UserInfo;
