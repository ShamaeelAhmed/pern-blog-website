const Reply = ({name, reply, picture}) => {
  return (
    <div className="comment reply">
      <img src={"nothing"} alt="Profile Img" loading="lazy" />
      <div>
        <span className="userName pointer">{name}</span>
        <span className="commentText">{reply}</span>
      </div>
    </div>
  );
};

export default Reply;
