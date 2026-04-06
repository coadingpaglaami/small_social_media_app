import { CommentItem } from "./CommentItem";

/* eslint-disable @typescript-eslint/no-explicit-any */
export const CommentList = ({ comments, onReply }:{ comments: any[]; onReply: (parentId: string, content: string) => void }) => {
  return (
    <div className="_timline_comment_main">
      {comments.map((comment) => (
        <CommentItem
          key={comment.id}
          comment={comment}
          onReply={onReply}
        />
      ))}
    </div>
  );
};