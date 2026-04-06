import { useState } from "react";
import { ImgIcon2, MicIcon } from "./Icons";

/* eslint-disable @next/next/no-img-element */
export const CommentBox = ({
  avatarSrc = "/assets/images/comment_img.png",
  onComment,
}: {
  avatarSrc?: string;
  onComment: (content: string) => void;
}) => {
  const [content, setContent] = useState("");

  const handleSubmit = () => {
    if (!content.trim()) return;
    onComment(content);
    setContent(""); // clear after submit
  };

  return (
    <div className="_feed_inner_comment_box">
      <div className="_feed_inner_comment_box_form">
        <div className="_feed_inner_comment_box_content">
          <div className="_feed_inner_comment_box_content_image">
            <img
              src={avatarSrc || "/assets/images/default_avatar.png"}
              alt=""
              className="_comment_img"
            />
          </div>

          <div className="_feed_inner_comment_box_content_txt">
            <textarea
              className="form-control _comment_textarea"
              placeholder="Write a comment"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
        </div>

        <div className="_feed_inner_comment_box_icon">
          <button
            className="_feed_inner_comment_box_icon_btn"
            onClick={handleSubmit}
          >
            <MicIcon />
          </button>

          <button
            className="_feed_inner_comment_box_icon_btn"
            onClick={handleSubmit}
          >
            <ImgIcon2 />
          </button>
        </div>
      </div>
    </div>
  );
};