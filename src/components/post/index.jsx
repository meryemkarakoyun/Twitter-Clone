import UserAvatar from "../post-form/user-avatar";
import Buttons from "./buttons";
import Content from "./content";
import Dropdown from "./dropdown";
import UserInfo from "./user-info";

const Post = ({ tweet }) => {
  return (
    <div className="border-b border-tw-gray p-4 flex gap-2 overflow-hidden">
      <UserAvatar photo={tweet.user.photo} name={tweet.user.name} />

      <div className="w-full min-w-0 flex flex-col gap-1">
        <div className="flex justify-between items-start gap-2">
          <UserInfo tweet={tweet} />
          <div className="shrink-0">
            <Dropdown tweet={tweet} />
          </div>
        </div>

        <Content data={tweet.content} />
        <Buttons tweet={tweet} />
      </div>
    </div>
  );
};

export default Post;
