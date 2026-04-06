/* eslint-disable @next/next/no-img-element */
/* eslint-disable jsx-a11y/alt-text */
import { useState } from "react";
import { CommentBox } from "./CommentBox";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const CommentItem = ({ comment, onReply }: { comment: any; onReply: (parentId: string, content: string) => void }) => {
  const [showReplyBox, setShowReplyBox] = useState(false);

  return (
    <div className="_comment_main _mar_b15">
      <div className="_comment_image">
        <img
          src={
            comment.user?.avatar ||
            "/assets/images/default_avatar.png"
          }
          className="_comment_img1"
        />
      </div>

      <div className="_comment_area">
        <div className="_comment_details">
          <h4 className="_comment_name_title">
            {comment.user.firstName}
          </h4>

          <p className="_comment_status_text">
            {comment.content}
          </p>

          {/* Reply button */}
          <button
            onClick={() => setShowReplyBox(!showReplyBox)}
          >
            Reply
          </button>

          {/* Reply input */}
          {showReplyBox && (
            <CommentBox
              onComment={(content) => {
                onReply(comment.id, content);
                setShowReplyBox(false);
              }}
            />
          )}
        </div>

        {/* 🔥 Recursive replies */}
        <div style={{ marginLeft: "40px" }}>
          {comment.replies?.map((reply) => (
            <CommentItem
              key={reply.id}
              comment={reply}
              onReply={onReply}
            />
          ))}
        </div>
      </div>
    </div>
  );
};