/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { CommentIcon, LikeEmoji, ShareIcon } from "./Icons";
import { PostDropdown } from "./PostDropDown";
import { CommentBox } from "./CommentBox";
import { formatDistanceToNow } from "date-fns"; // Recommended: npm install date-fns
import { CommentList } from "./CommentList";

/* eslint-disable @next/next/no-img-element */
type ApiPost = {
  id: string;
  content: string;
  image: string | null;
  isPrivate: boolean;
  createdAt: string;
  authorId: string;
  author: {
    id: string;
    firstName: string;
    lastName: string;
    avatar?: string; // Add this to your Prisma schema later if needed
  };
  likes: { id: string }[]; // This will have 1 item if the current user liked it, 0 if not
  _count: {
    likes: number;
    comments: number;
  };
  comments: any[];
};

// Recommended: npm install date-fns

interface PostCardProps {
  post: ApiPost;
  onLike: () => void;
  onComment: (content: string) => void;
  onReply: (parentId: string, content: string) => void;
}

export const PostCard = ({
  post,
  onLike,
  onComment,
  onReply,
}: PostCardProps) => {
  // If likes array has an item, it means the current user liked it (based on your Prisma query)
  const isLikedByMe = post.likes.length > 0;
  const [showComments, setShowComments] = useState(false);

  const fullName = `${post.author.firstName} ${post.author.lastName}`;
  const timeAgo = formatDistanceToNow(new Date(post.createdAt), {
    addSuffix: true,
  });

  return (
    <div className="_feed_inner_timeline_post_area _b_radious6 _padd_b24 _padd_t24 _mar_b16">
      <div className="_feed_inner_timeline_content _padd_r24 _padd_l24">
        <div className="_feed_inner_timeline_post_top">
          <div className="_feed_inner_timeline_post_box">
            <div className="_feed_inner_timeline_post_box_image">
              {/* Fallback image if author.avatar is missing */}
              <img
                src={post.author.avatar || "/assets/images/default-avatar.png"}
                alt=""
                className="_post_img"
              />
            </div>
            <div className="_feed_inner_timeline_post_box_txt">
              <h4 className="_feed_inner_timeline_post_box_title">
                {fullName}
              </h4>
              <p className="_feed_inner_timeline_post_box_para">
                {timeAgo} .{" "}
                <a href="#0">{post.isPrivate ? "Private" : "Public"}</a>
              </p>
            </div>
          </div>
          <PostDropdown postId={post.id} />
        </div>

        <h4 className="_feed_inner_timeline_post_title">{post.content}</h4>

        {post.image && (
          <div className="_feed_inner_timeline_image">
            <img src={post.image} alt="" className="_time_img" />
          </div>
        )}
      </div>

      <div className="_feed_inner_timeline_total_reacts _padd_r24 _padd_l24 _mar_b26">
        <div className="_feed_inner_timeline_total_reacts_image">
          {/* Showing a static like icon if count > 0 */}
          {post._count.likes > 0 && (
            <img
              src="/assets/images/react_1.png"
              alt="react"
              className="_react_img1"
            />
          )}
          <p className="_feed_inner_timeline_total_reacts_para">
            {post._count.likes} likes
          </p>
        </div>
        <div className="_feed_inner_timeline_total_reacts_txt">
          <p className="_feed_inner_timeline_total_reacts_para1">
            <a
              href="#0"
              onClick={(e) => {
                e.preventDefault();
                setShowComments(!showComments);
              }}
            >
              <span>{post._count.comments || 0}</span> Comment
            </a>
          </p>
          <p className="_feed_inner_timeline_total_reacts_para2">
            <span>0</span> Share
          </p>
        </div>
      </div>

      <div className="_feed_inner_timeline_reaction">
        <button
          className={`_feed_inner_timeline_reaction_emoji _feed_reaction${isLikedByMe ? " _feed_reaction_active" : ""}`}
          onClick={onLike}
        >
          <span className="_feed_inner_timeline_reaction_link">
            {/* Note: You might want to change HahaEmoji to a Like icon if you aren't doing multi-reactions yet */}
            <span>
              <LikeEmoji /> {isLikedByMe ? "Liked" : "Like"}
            </span>
          </span>
        </button>

        <button
          className="_feed_inner_timeline_reaction_comment _feed_reaction"
          onClick={() => setShowComments(!showComments)}
        >
          <span className="_feed_inner_timeline_reaction_link">
            <span>
              <CommentIcon /> Comment
            </span>
          </span>
        </button>

        <button className="_feed_inner_timeline_reaction_share _feed_reaction">
          <span className="_feed_inner_timeline_reaction_link">
            <span>
              <ShareIcon /> Share
            </span>
          </span>
        </button>
      </div>

      {showComments && (
        <div className="_feed_inner_timeline_cooment_area">
          {/* Root comment input */}
          <CommentBox onComment={onComment} />

          {/* Comment tree */}
          <CommentList comments={post.comments} onReply={onReply} />
        </div>
      )}
    </div>
  );
};
