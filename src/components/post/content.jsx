const Content = ({ data }) => {
  if (!data) return null;
  return (
    <div className="my-2">
      {data.text && <p>{data.text}</p>}

      {data.image && (
        <img src={data.image} alt="content" className="rounded-xl my-2 max-w-full w-full object-cover" />
      )}
    </div>
  );
};

export default Content;
