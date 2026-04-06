/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
"use client";
import { useState } from "react";
import {
  desktopStories,
  events,
  exploreItems,
  friends,
  mightLike,
  mobileStories,
  suggestedPeople,
} from "./data";
import { NotificationDropdown } from "./NotificationDropDown";
import { ProfileDropdown } from "./ProfileDropDown";
import { SendIcon } from "./Icons";
import { PostCard } from "./PostCard";
import {
  useFeed,
  createPost,
  likePost,
  commentPost,
  useCommentPost,
  useLikePost,
  useReplyPost,
} from "@/features/post";
import { useRef } from "react";

export const MainFeed = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [postText, setPostText] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
  const [loadingPost, setLoadingPost] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [friendSearch, setFriendSearch] = useState("");

  const {
    data,
    isLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
  } = useFeed();
  const { mutate: commentMutate, isPending } = useCommentPost();
  const { mutate: replyMutate } = useReplyPost();
  const { mutate: likeMutate } = useLikePost();

  const feedPosts = data?.pages.flatMap((p) => p.data) ?? [];

  const handleCreatePost = async () => {
    if (!postText && !fileRef.current?.files?.[0]) return;

    try {
      setLoadingPost(true);
      setError(null);

      const formData = new FormData();
      formData.append("content", postText);

      if (fileRef.current?.files?.[0]) {
        formData.append("image", fileRef.current.files[0]);
      }

      await createPost(formData);

      setPostText("");
      setPreview(null);
      if (fileRef.current) fileRef.current.value = "";
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to post");
    } finally {
      setLoadingPost(false);
    }
  };
  const handleLike = async (postId: string) => {
    try {
      likeMutate(postId);
      refetch(); // Refetch to get updated like count and status
    } catch {}
  };

  const handleComment = (postId: string, content: string) => {
    commentMutate(
      { postId, content },
      {
        onSuccess: () => {
          refetch(); // Refetch to get the new comment
        },
      },
    );
  };

  const handleReply = (postId: string, parentId: string, content: string) => {
    replyMutate({ postId, parentId, content });
  };

  const filteredFriends = friends.filter((f) =>
    f.name.toLowerCase().includes(friendSearch.toLowerCase()),
  );

  return (
    <div className={`_layout _layout_main_wrapper${darkMode ? " dark" : ""}`}>
      {/* Dark/Light Mode Toggle */}
      <div className="_layout_mode_swithing_btn">
        <button
          type="button"
          className="_layout_swithing_btn_link"
          onClick={() => setDarkMode(!darkMode)}
        >
          <div className="_layout_swithing_btn">
            <div className="_layout_swithing_btn_round"></div>
          </div>
          <div className="_layout_change_btn_ic1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="11"
              height="16"
              fill="none"
              viewBox="0 0 11 16"
            >
              <path
                fill="#fff"
                d="M2.727 14.977l.04-.498-.04.498zm-1.72-.49l.489-.11-.489.11zM3.232 1.212L3.514.8l-.282.413zM9.792 8a6.5 6.5 0 00-6.5-6.5v-1a7.5 7.5 0 017.5 7.5h-1zm-6.5 6.5a6.5 6.5 0 006.5-6.5h1a7.5 7.5 0 01-7.5 7.5v-1zm-.525-.02c.173.013.348.02.525.02v1c-.204 0-.405-.008-.605-.024l.08-.997zm-.261-1.83A6.498 6.498 0 005.792 7h1a7.498 7.498 0 01-3.791 6.52l-.495-.87zM5.792 7a6.493 6.493 0 00-2.841-5.374L3.514.8A7.493 7.493 0 016.792 7h-1zm-3.105 8.476c-.528-.042-.985-.077-1.314-.155-.316-.075-.746-.242-.854-.726l.977-.217c-.028-.124-.145-.09.106-.03.237.056.6.086 1.165.131l-.08.997zm.314-1.956c-.622.354-1.045.596-1.31.792a.967.967 0 00-.204.185c-.01.013.027-.038.009-.12l-.977.218a.836.836 0 01.144-.666c.112-.162.27-.3.433-.42.324-.24.814-.519 1.41-.858L3 13.52zM3.292 1.5a.391.391 0 00.374-.285A.382.382 0 003.514.8l-.563.826A.618.618 0 012.702.95a.609.609 0 01.59-.45v1z"
              />
            </svg>
          </div>
          <div className="_layout_change_btn_ic2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                cx="12"
                cy="12"
                r="4.389"
                stroke="#fff"
                transform="rotate(-90 12 12)"
              />
              <path
                stroke="#fff"
                strokeLinecap="round"
                d="M3.444 12H1M23 12h-2.444M5.95 5.95L4.222 4.22M19.778 19.779L18.05 18.05M12 3.444V1M12 23v-2.445M18.05 5.95l1.728-1.729M4.222 19.779L5.95 18.05"
              />
            </svg>
          </div>
        </button>
      </div>

      <div className="_main_layout">
        {/* ── NAVBAR ── */}
        <nav className="navbar navbar-expand-lg navbar-light _header_nav _padd_t10">
          <div className="container _custom_container">
            <div className="_logo_wrap">
              <a className="navbar-brand" href="feed.html">
                <img
                  src="/assets/images/logo.svg"
                  alt="Logo"
                  className="_nav_logo"
                />
              </a>
            </div>
            <button
              className="navbar-toggler bg-light"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div
              className="collapse navbar-collapse"
              id="navbarSupportedContent"
            >
              <div className="_header_form ms-auto">
                <div className="_header_form_grp">
                  <svg
                    className="_header_form_svg"
                    xmlns="http://www.w3.org/2000/svg"
                    width="17"
                    height="17"
                    fill="none"
                    viewBox="0 0 17 17"
                  >
                    <circle cx="7" cy="7" r="6" stroke="#666" />
                    <path stroke="#666" strokeLinecap="round" d="M16 16l-3-3" />
                  </svg>
                  <input
                    className="form-control me-2 _inpt1"
                    type="search"
                    placeholder="input search text"
                    aria-label="Search"
                  />
                </div>
              </div>
              <ul className="navbar-nav mb-2 mb-lg-0 _header_nav_list ms-auto _mar_r8">
                <li className="nav-item _header_nav_item">
                  <a
                    className="nav-link _header_nav_link_active _header_nav_link"
                    href="feed.html"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="21"
                      fill="none"
                      viewBox="0 0 18 21"
                    >
                      <path
                        className="_home_active"
                        stroke="#000"
                        strokeWidth="1.5"
                        strokeOpacity=".6"
                        d="M1 9.924c0-1.552 0-2.328.314-3.01.313-.682.902-1.187 2.08-2.196l1.143-.98C6.667 1.913 7.732 1 9 1c1.268 0 2.333.913 4.463 2.738l1.142.98c1.179 1.01 1.768 1.514 2.081 2.196.314.682.314 1.458.314 3.01v4.846c0 2.155 0 3.233-.67 3.902-.669.67-1.746.67-3.901.67H5.57c-2.155 0-3.232 0-3.902-.67C1 18.002 1 16.925 1 14.77V9.924z"
                      />
                      <path
                        className="_home_active"
                        stroke="#000"
                        strokeOpacity=".6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                        d="M11.857 19.341v-5.857a1 1 0 00-1-1H7.143a1 1 0 00-1 1v5.857"
                      />
                    </svg>
                  </a>
                </li>
                <li className="nav-item _header_nav_item">
                  <a
                    className="nav-link _header_nav_link"
                    href="friend-request.html"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="26"
                      height="20"
                      fill="none"
                      viewBox="0 0 26 20"
                    >
                      <path
                        fill="#000"
                        fillOpacity=".6"
                        fillRule="evenodd"
                        d="M12.79 12.15h.429c2.268.015 7.45.243 7.45 3.732 0 3.466-5.002 3.692-7.415 3.707h-.894c-2.268-.015-7.452-.243-7.452-3.727 0-3.47 5.184-3.697 7.452-3.711l.297-.001h.132zm0 1.75c-2.792 0-6.12.34-6.12 1.962 0 1.585 3.13 1.955 5.864 1.976l.255.002c2.792 0 6.118-.34 6.118-1.958 0-1.638-3.326-1.982-6.118-1.982zm9.343-2.224c2.846.424 3.444 1.751 3.444 2.79 0 .636-.251 1.794-1.931 2.43a.882.882 0 01-1.137-.506.873.873 0 01.51-1.13c.796-.3.796-.633.796-.793 0-.511-.654-.868-1.944-1.06a.878.878 0 01-.741-.996.886.886 0 011.003-.735zm-17.685.735a.878.878 0 01-.742.997c-1.29.19-1.944.548-1.944 1.059 0 .16 0 .491.798.793a.873.873 0 01-.314 1.693.897.897 0 01-.313-.057C.25 16.259 0 15.1 0 14.466c0-1.037.598-2.366 3.446-2.79.485-.06.929.257 1.002.735zM12.789 0c2.96 0 5.368 2.392 5.368 5.33 0 2.94-2.407 5.331-5.368 5.331h-.031a5.329 5.329 0 01-3.782-1.57 5.253 5.253 0 01-1.553-3.764C7.423 2.392 9.83 0 12.789 0zm0 1.75c-1.987 0-3.604 1.607-3.604 3.58a3.526 3.526 0 001.04 2.527 3.58 3.58 0 002.535 1.054l.03.875v-.875c1.987 0 3.605-1.605 3.605-3.58S14.777 1.75 12.789 1.75zm7.27-.607a4.222 4.222 0 013.566 4.172c-.004 2.094-1.58 3.89-3.665 4.181a.88.88 0 01-.994-.745.875.875 0 01.75-.989 2.494 2.494 0 002.147-2.45 2.473 2.473 0 00-2.09-2.443.876.876 0 01-.726-1.005.881.881 0 011.013-.721zm-13.528.72a.876.876 0 01-.726 1.006 2.474 2.474 0 00-2.09 2.446A2.493 2.493 0 005.86 7.762a.875.875 0 11-.243 1.734c-2.085-.29-3.66-2.087-3.664-4.179 0-2.082 1.5-3.837 3.566-4.174a.876.876 0 011.012.72z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </a>
                </li>
                <NotificationDropdown />
                <li className="nav-item _header_nav_item">
                  <a className="nav-link _header_nav_link" href="chat.html">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="23"
                      height="22"
                      fill="none"
                      viewBox="0 0 23 22"
                    >
                      <path
                        fill="#000"
                        fillOpacity=".6"
                        fillRule="evenodd"
                        d="M11.43 0c2.96 0 5.743 1.143 7.833 3.22 4.32 4.29 4.32 11.271 0 15.562C17.145 20.886 14.293 22 11.405 22c-1.575 0-3.16-.33-4.643-1.012-.437-.174-.847-.338-1.14-.338-.338.002-.793.158-1.232.308-.9.307-2.022.69-2.852-.131-.826-.822-.445-1.932-.138-2.826.152-.44.307-.895.307-1.239 0-.282-.137-.642-.347-1.161C-.57 11.46.322 6.47 3.596 3.22A11.04 11.04 0 0111.43 0zm0 1.535A9.5 9.5 0 004.69 4.307a9.463 9.463 0 00-1.91 10.686c.241.592.474 1.17.474 1.77 0 .598-.207 1.201-.39 1.733-.15.439-.378 1.1-.231 1.245.143.147.813-.085 1.255-.235.53-.18 1.133-.387 1.73-.391.597 0 1.161.225 1.758.463 3.655 1.679 7.98.915 10.796-1.881 3.716-3.693 3.716-9.7 0-13.391a9.5 9.5 0 00-6.74-2.77zm4.068 8.867c.57 0 1.03.458 1.03 1.024 0 .566-.46 1.023-1.03 1.023a1.023 1.023 0 11-.01-2.047h.01zm-4.131 0c.568 0 1.03.458 1.03 1.024 0 .566-.462 1.023-1.03 1.023a1.03 1.03 0 01-1.035-1.024c0-.566.455-1.023 1.025-1.023h.01zm-4.132 0c.568 0 1.03.458 1.03 1.024 0 .566-.462 1.023-1.03 1.023a1.022 1.022 0 11-.01-2.047h.01z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="_counting">2</span>
                  </a>
                </li>
              </ul>
              <ProfileDropdown />
            </div>
          </div>
        </nav>

        {/* ── MOBILE MENU ── */}
        <div className="_header_mobile_menu">
          <div className="_header_mobile_menu_wrap">
            <div className="container">
              <div className="_header_mobile_menu">
                <div className="row">
                  <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                    <div className="_header_mobile_menu_top_inner">
                      <div className="_header_mobile_menu_logo">
                        <a href="feed.html">
                          <img
                            src="/assets/images/logo.svg"
                            alt=""
                            className="_nav_logo"
                          />
                        </a>
                      </div>
                      <div className="_header_mobile_menu_right">
                        <a href="#0" className="_header_mobile_search">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="17"
                            height="17"
                            fill="none"
                            viewBox="0 0 17 17"
                          >
                            <circle cx="7" cy="7" r="6" stroke="#666" />
                            <path
                              stroke="#666"
                              strokeLinecap="round"
                              d="M16 16l-3-3"
                            />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── MOBILE BOTTOM NAV ── */}
        <div className="_mobile_navigation_bottom_wrapper">
          <div className="_mobile_navigation_bottom_wrap">
            <div className="container">
              <div className="row">
                <div className="col-xl-12 col-lg-12 col-md-12">
                  <ul className="_mobile_navigation_bottom_list">
                    <li className="_mobile_navigation_bottom_item">
                      <a
                        href="feed.html"
                        className="_mobile_navigation_bottom_link _mobile_navigation_bottom_link_active"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="27"
                          fill="none"
                          viewBox="0 0 24 27"
                        >
                          <path
                            className="_mobile_svg"
                            fill="#000"
                            fillOpacity=".6"
                            stroke="#666666"
                            strokeWidth="1.5"
                            d="M1 13.042c0-2.094 0-3.141.431-4.061.432-.92 1.242-1.602 2.862-2.965l1.571-1.321C8.792 2.232 10.256 1 12 1c1.744 0 3.208 1.232 6.136 3.695l1.572 1.321c1.62 1.363 2.43 2.044 2.86 2.965.432.92.432 1.967.432 4.06v6.54c0 2.908 0 4.362-.92 5.265-.921.904-2.403.904-5.366.904H7.286c-2.963 0-4.445 0-5.365-.904C1 23.944 1 22.49 1 19.581v-6.54z"
                          />
                          <path
                            fill="#fff"
                            stroke="#fff"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M9.07 18.497h5.857v7.253H9.07v-7.253z"
                          />
                        </svg>
                      </a>
                    </li>
                    <li className="_mobile_navigation_bottom_item">
                      <a
                        href="friend-request.html"
                        className="_mobile_navigation_bottom_link"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="27"
                          height="20"
                          fill="none"
                          viewBox="0 0 27 20"
                        >
                          <path
                            className="_dark_svg"
                            fill="#000"
                            fillOpacity=".6"
                            fillRule="evenodd"
                            d="M13.334 12.405h.138l.31.001c2.364.015 7.768.247 7.768 3.81 0 3.538-5.215 3.769-7.732 3.784h-.932c-2.364-.015-7.77-.247-7.77-3.805 0-3.543 5.405-3.774 7.77-3.789l.31-.001h.138zm0 1.787c-2.91 0-6.38.348-6.38 2.003 0 1.619 3.263 1.997 6.114 2.018l.266.001c2.91 0 6.379-.346 6.379-1.998 0-1.673-3.469-2.024-6.38-2.024zm9.742-2.27c2.967.432 3.59 1.787 3.59 2.849 0 .648-.261 1.83-2.013 2.48a.953.953 0 01-.327.058.919.919 0 01-.858-.575.886.886 0 01.531-1.153c.83-.307.83-.647.83-.81 0-.522-.682-.886-2.027-1.082a.9.9 0 01-.772-1.017c.074-.488.54-.814 1.046-.75zm-18.439.75a.9.9 0 01-.773 1.017c-1.345.196-2.027.56-2.027 1.082 0 .163 0 .501.832.81a.886.886 0 01.531 1.153.92.92 0 01-.858.575.953.953 0 01-.327-.058C.262 16.6 0 15.418 0 14.77c0-1.06.623-2.417 3.592-2.85.506-.061.97.263 1.045.751zM13.334 0c3.086 0 5.596 2.442 5.596 5.442 0 3.001-2.51 5.443-5.596 5.443H13.3a5.616 5.616 0 01-3.943-1.603A5.308 5.308 0 017.74 5.439C7.739 2.442 10.249 0 13.334 0zm0 1.787c-2.072 0-3.758 1.64-3.758 3.655-.003.977.381 1.89 1.085 2.58a3.772 3.772 0 002.642 1.076l.03.894v-.894c2.073 0 3.76-1.639 3.76-3.656 0-2.015-1.687-3.655-3.76-3.655z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </a>
                    </li>
                    <li className="_mobile_navigation_bottom_item">
                      <a href="#" className="_mobile_navigation_bottom_link">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="25"
                          height="27"
                          fill="none"
                          viewBox="0 0 25 27"
                        >
                          <path
                            className="_dark_svg"
                            fill="#000"
                            fillOpacity=".6"
                            fillRule="evenodd"
                            d="M10.17 23.46c.671.709 1.534 1.098 2.43 1.098.9 0 1.767-.39 2.44-1.099.36-.377.976-.407 1.374-.067.4.34.432.923.073 1.3-1.049 1.101-2.428 1.708-3.886 1.708h-.003c-1.454-.001-2.831-.608-3.875-1.71a.885.885 0 01.072-1.298 1.01 1.01 0 011.374.068zM12.663 0c5.768 0 9.642 4.251 9.642 8.22 0 2.043.549 2.909 1.131 3.827.576.906 1.229 1.935 1.229 3.88-.453 4.97-5.935 5.375-12.002 5.375-6.067 0-11.55-.405-11.998-5.296-.004-2.024.649-3.053 1.225-3.959l.203-.324c.501-.814.928-1.7.928-3.502C3.022 4.25 6.897 0 12.664 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="_counting">6</span>
                      </a>
                    </li>
                    <li className="_mobile_navigation_bottom_item">
                      <a
                        href="chat.html"
                        className="_mobile_navigation_bottom_link"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <path
                            className="_dark_svg"
                            fill="#000"
                            fillOpacity=".6"
                            fillRule="evenodd"
                            d="M12.002 0c3.208 0 6.223 1.239 8.487 3.489 4.681 4.648 4.681 12.211 0 16.86-2.294 2.28-5.384 3.486-8.514 3.486-1.706 0-3.423-.358-5.03-1.097-.474-.188-.917-.366-1.235-.366-.366.003-.859.171-1.335.334-.976.333-2.19.748-3.09-.142-.895-.89-.482-2.093-.149-3.061.164-.477.333-.97.333-1.342 0-.306-.149-.697-.376-1.259C-1 12.417-.032 7.011 3.516 3.49A11.96 11.96 0 0112.002 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="_counting">2</span>
                      </a>
                    </li>
                    <div className="_header_mobile_toggle">
                      <button type="button" className="_header_mobile_btn_link">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="18"
                          height="14"
                          fill="none"
                          viewBox="0 0 18 14"
                        >
                          <path
                            stroke="#666"
                            strokeLinecap="round"
                            strokeWidth="1.5"
                            d="M1 1h16M1 7h16M1 13h16"
                          />
                        </svg>
                      </button>
                    </div>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── MAIN LAYOUT ── */}
        <div className="container _custom_container">
          <div className="_layout_inner_wrap">
            <div className="row">
              {/* ── LEFT SIDEBAR ── */}
              <div className="col-xl-3 col-lg-3 col-md-12 col-sm-12">
                <div className="_layout_left_sidebar_wrap">
                  {/* Explore */}
                  <div className="_layout_left_sidebar_inner">
                    <div className="_left_inner_area_explore _padd_t24 _padd_b6 _padd_r24 _padd_l24 _b_radious6 _feed_inner_area">
                      <h4 className="_left_inner_area_explore_title _title5 _mar_b24">
                        Explore
                      </h4>
                      <ul className="_left_inner_area_explore_list">
                        {exploreItems.map((item) => (
                          <li
                            key={item.label}
                            className={`_left_inner_area_explore_item${item.badge ? " _explore_item" : ""}`}
                          >
                            <a
                              href={item.href || "#0"}
                              className="_left_inner_area_explore_link"
                            >
                              {item.icon}
                              {item.label}
                            </a>
                            {item.badge && (
                              <span className="_left_inner_area_explore_link_txt">
                                {item.badge}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Suggested People */}
                  <div className="_layout_left_sidebar_inner">
                    <div className="_left_inner_area_suggest _padd_t24 _padd_b6 _padd_r24 _padd_l24 _b_radious6 _feed_inner_area">
                      <div className="_left_inner_area_suggest_content _mar_b24">
                        <h4 className="_left_inner_area_suggest_content_title _title5">
                          Suggested People
                        </h4>
                        <span className="_left_inner_area_suggest_content_txt">
                          <a
                            className="_left_inner_area_suggest_content_txt_link"
                            href="#0"
                          >
                            See All
                          </a>
                        </span>
                      </div>
                      {suggestedPeople.map((person) => (
                        <div
                          key={person.name}
                          className="_left_inner_area_suggest_info"
                        >
                          <div className="_left_inner_area_suggest_info_box">
                            <div className="_left_inner_area_suggest_info_image">
                              <a href="profile.html">
                                <img
                                  src={person.img}
                                  alt=""
                                  className="_info_img"
                                />
                              </a>
                            </div>
                            <div className="_left_inner_area_suggest_info_txt">
                              <a href="profile.html">
                                <h4 className="_left_inner_area_suggest_info_title">
                                  {person.name}
                                </h4>
                              </a>
                              <p className="_left_inner_area_suggest_info_para">
                                {person.role}
                              </p>
                            </div>
                          </div>
                          <div className="_left_inner_area_suggest_info_link">
                            <a href="#0" className="_info_link">
                              Connect
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Events */}
                  <div className="_layout_left_sidebar_inner">
                    <div className="_left_inner_area_event _padd_t24 _padd_b6 _padd_r24 _padd_l24 _b_radious6 _feed_inner_area">
                      <div className="_left_inner_event_content">
                        <h4 className="_left_inner_event_title _title5">
                          Events
                        </h4>
                        <a href="event.html" className="_left_inner_event_link">
                          See all
                        </a>
                      </div>
                      {events.map((ev, i) => (
                        <a
                          key={i}
                          className="_left_inner_event_card_link"
                          href="event-single.html"
                        >
                          <div className="_left_inner_event_card">
                            <div className="_left_inner_event_card_iamge">
                              <img src={ev.img} alt="" className="_card_img" />
                            </div>
                            <div className="_left_inner_event_card_content">
                              <div className="_left_inner_card_date">
                                <p className="_left_inner_card_date_para">
                                  {ev.date}
                                </p>
                                <p className="_left_inner_card_date_para1">
                                  {ev.month}
                                </p>
                              </div>
                              <div className="_left_inner_card_txt">
                                <h4 className="_left_inner_event_card_title">
                                  {ev.title}
                                </h4>
                              </div>
                            </div>
                            <hr className="_underline" />
                            <div className="_left_inner_event_bottom">
                              <p className="_left_iner_event_bottom">
                                {ev.going}
                              </p>
                              <button className="_left_iner_event_bottom_link">
                                Going
                              </button>
                            </div>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* ── MIDDLE FEED ── */}
              <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                <div className="_layout_middle_wrap">
                  <div className="_layout_middle_inner">
                    {/* Desktop Stories */}
                    <div className="_feed_inner_ppl_card _mar_b16">
                      <div className="_feed_inner_story_arrow">
                        <button
                          type="button"
                          className="_feed_inner_story_arrow_btn"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="9"
                            height="8"
                            fill="none"
                            viewBox="0 0 9 8"
                          >
                            <path
                              fill="#fff"
                              d="M8 4l.366-.341.318.341-.318.341L8 4zm-7 .5a.5.5 0 010-1v1zM5.566.659l2.8 3-.732.682-2.8-3L5.566.66zm2.8 3.682l-2.8 3-.732-.682 2.8-3 .732.682zM8 4.5H1v-1h7v1z"
                            />
                          </svg>
                        </button>
                      </div>
                      <div className="row">
                        {desktopStories.map((s, i) => (
                          <div
                            key={i}
                            className={`col-xl-3 col-lg-3 col-md-4 col-sm-4${i >= 2 ? " _custom_mobile_none" : ""}${i >= 3 ? " _custom_none" : ""} col`}
                          >
                            {s.isOwn ? (
                              <div className="_feed_inner_profile_story _b_radious6">
                                <div className="_feed_inner_profile_story_image">
                                  <img
                                    src={s.img}
                                    alt=""
                                    className="_profile_story_img"
                                  />
                                  <div className="_feed_inner_story_txt">
                                    <div className="_feed_inner_story_btn">
                                      <button className="_feed_inner_story_btn_link">
                                        <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          width="10"
                                          height="10"
                                          fill="none"
                                          viewBox="0 0 10 10"
                                        >
                                          <path
                                            stroke="#fff"
                                            strokeLinecap="round"
                                            d="M.5 4.884h9M4.884 9.5v-9"
                                          />
                                        </svg>
                                      </button>
                                    </div>
                                    <p className="_feed_inner_story_para">
                                      Your Story
                                    </p>
                                  </div>
                                </div>
                              </div>
                            ) : (
                              <div className="_feed_inner_public_story _b_radious6">
                                <div className="_feed_inner_public_story_image">
                                  <img
                                    src={s.img}
                                    alt=""
                                    className="_public_story_img"
                                  />
                                  <div className="_feed_inner_pulic_story_txt">
                                    <p className="_feed_inner_pulic_story_para">
                                      {s.name}
                                    </p>
                                  </div>
                                  <div className="_feed_inner_public_mini">
                                    <img
                                      src={s.miniImg}
                                      alt=""
                                      className="_public_mini_img"
                                    />
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Mobile Stories */}
                    <div className="_feed_inner_ppl_card_mobile _mar_b16">
                      <div className="_feed_inner_ppl_card_area">
                        <ul className="_feed_inner_ppl_card_area_list">
                          {mobileStories.map((s, i) => (
                            <li
                              key={i}
                              className="_feed_inner_ppl_card_area_item"
                            >
                              <a
                                href="#0"
                                className="_feed_inner_ppl_card_area_link"
                              >
                                {s.isOwn ? (
                                  <div className="_feed_inner_ppl_card_area_story">
                                    <img
                                      src={s.img}
                                      alt=""
                                      className="_card_story_img"
                                    />
                                    <div className="_feed_inner_ppl_btn">
                                      <button
                                        className="_feed_inner_ppl_btn_link"
                                        type="button"
                                      >
                                        <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          width="12"
                                          height="12"
                                          fill="none"
                                          viewBox="0 0 12 12"
                                        >
                                          <path
                                            stroke="#fff"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M6 2.5v7M2.5 6h7"
                                          />
                                        </svg>
                                      </button>
                                    </div>
                                  </div>
                                ) : (
                                  <div
                                    className={
                                      s.active
                                        ? "_feed_inner_ppl_card_area_story_active"
                                        : "_feed_inner_ppl_card_area_story_inactive"
                                    }
                                  >
                                    <img
                                      src={s.img}
                                      alt=""
                                      className="_card_story_img1"
                                    />
                                  </div>
                                )}
                                <p
                                  className={
                                    s.isOwn
                                      ? "_feed_inner_ppl_card_area_link_txt"
                                      : "_feed_inner_ppl_card_area_txt"
                                  }
                                >
                                  {s.name}
                                </p>
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Post Composer */}
                    <div className="_feed_inner_text_area _b_radious6 _padd_b24 _padd_t24 _padd_r24 _padd_l24 _mar_b16">
                      <div className="_feed_inner_text_area_box">
                        <div className="_feed_inner_text_area_box_image">
                          <img
                            src="/assets/images/txt_img.png"
                            alt=""
                            className="_txt_img"
                          />
                        </div>
                        <div className="form-floating _feed_inner_text_area_box_form">
                          <textarea
                            className="form-control _textarea"
                            placeholder="Write something ..."
                            id="floatingTextarea"
                            value={postText}
                            onChange={(e) => setPostText(e.target.value)}
                          ></textarea>
                          <input
                            type="file"
                            ref={fileRef}
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                setPreview(URL.createObjectURL(file));
                              }
                            }}
                          />
                          {preview && (
                            <div style={{ marginTop: "10px" }}>
                              <img
                                src={preview}
                                alt="preview"
                                style={{ width: "100%", borderRadius: "8px" }}
                              />
                            </div>
                          )}
                          <label
                            className="_feed_textarea_label"
                            htmlFor="floatingTextarea"
                          >
                            Write something ...
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="23"
                              height="24"
                              fill="none"
                              viewBox="0 0 23 24"
                            >
                              <path
                                fill="#666"
                                d="M19.504 19.209c.332 0 .601.289.601.646 0 .326-.226.596-.52.64l-.081.005h-6.276c-.332 0-.602-.289-.602-.645 0-.327.227-.597.52-.64l.082-.006h6.276zM13.4 4.417c1.139-1.223 2.986-1.223 4.125 0l1.182 1.268c1.14 1.223 1.14 3.205 0 4.427L9.82 19.649a2.619 2.619 0 01-1.916.85h-3.64c-.337 0-.61-.298-.6-.66l.09-3.941a3.019 3.019 0 01.794-1.982l8.852-9.5zm-.688 2.562l-7.313 7.85a1.68 1.68 0 00-.441 1.101l-.077 3.278h3.023c.356 0 .698-.133.968-.376l.098-.096 7.35-7.887-3.608-3.87zm3.962-1.65a1.633 1.633 0 00-2.423 0l-.688.737 3.606 3.87.688-.737c.631-.678.666-1.755.105-2.477l-.105-.124-1.183-1.268z"
                              />
                            </svg>
                          </label>
                        </div>
                      </div>
                      {error && (
                        <p style={{ color: "red", marginTop: "10px" }}>
                          {error}
                        </p>
                      )}
                      {/* Desktop Composer Actions */}
                      <div className="_feed_inner_text_area_bottom">
                        <div className="_feed_inner_text_area_item">
                          {[
                            {
                              label: "Photo",
                              icon: (
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="20"
                                  height="20"
                                  fill="none"
                                  viewBox="0 0 20 20"
                                >
                                  <path
                                    fill="#666"
                                    d="M13.916 0c3.109 0 5.18 2.429 5.18 5.914v8.17c0 3.486-2.072 5.916-5.18 5.916H5.999C2.89 20 .827 17.572.827 14.085v-8.17C.827 2.43 2.897 0 6 0h7.917zm0 1.504H5.999c-2.321 0-3.799 1.735-3.799 4.41v8.17c0 2.68 1.472 4.412 3.799 4.412h7.917c2.328 0 3.807-1.734 3.807-4.411v-8.17c0-2.678-1.478-4.411-3.807-4.411zm.65 8.68l.12.125 1.9 2.147a.803.803 0 01-.016 1.063.642.642 0 01-.894.058l-.076-.074-1.9-2.148a.806.806 0 00-1.205-.028l-.074.087-2.04 2.717c-.722.963-2.02 1.066-2.86.26l-.111-.116-.814-.91a.562.562 0 00-.793-.07l-.075.073-1.4 1.617a.645.645 0 01-.97.029.805.805 0 01-.09-.977l.064-.086 1.4-1.617c.736-.852 1.95-.897 2.734-.137l.114.12.81.905a.587.587 0 00.861.033l.07-.078 2.04-2.718c.81-1.08 2.27-1.19 3.205-.275zM6.831 4.64c1.265 0 2.292 1.125 2.292 2.51 0 1.386-1.027 2.511-2.292 2.511S4.54 8.537 4.54 7.152c0-1.386 1.026-2.51 2.291-2.51zm0 1.504c-.507 0-.918.451-.918 1.007 0 .555.411 1.006.918 1.006.507 0 .919-.451.919-1.006 0-.556-.412-1.007-.919-1.007z"
                                  />
                                </svg>
                              ),
                            },
                            {
                              label: "Video",
                              icon: (
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="22"
                                  height="24"
                                  fill="none"
                                  viewBox="0 0 22 24"
                                >
                                  <path
                                    fill="#666"
                                    d="M11.485 4.5c2.213 0 3.753 1.534 3.917 3.784l2.418-1.082c1.047-.468 2.188.327 2.271 1.533l.005.141v6.64c0 1.237-1.103 2.093-2.155 1.72l-.121-.047-2.418-1.083c-.164 2.25-1.708 3.785-3.917 3.785H5.76c-2.343 0-3.932-1.72-3.932-4.188V8.688c0-2.47 1.589-4.188 3.932-4.188h5.726zm0 1.5H5.76C4.169 6 3.197 7.05 3.197 8.688v7.015c0 1.636.972 2.688 2.562 2.688h5.726c1.586 0 2.562-1.054 2.562-2.688v-.686-6.329c0-1.636-.973-2.688-2.562-2.688zM18.4 8.57l-.062.02-2.921 1.306v4.596l2.921 1.307c.165.073.343-.036.38-.215l.008-.07V8.876c0-.195-.16-.334-.326-.305z"
                                  />
                                </svg>
                              ),
                            },
                            {
                              label: "Event",
                              icon: (
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="22"
                                  height="24"
                                  fill="none"
                                  viewBox="0 0 22 24"
                                >
                                  <path
                                    fill="#666"
                                    d="M14.371 2c.32 0 .585.262.627.603l.005.095v.788c2.598.195 4.188 2.033 4.18 5v8.488c0 3.145-1.786 5.026-4.656 5.026H7.395C4.53 22 2.74 20.087 2.74 16.904V8.486c0-2.966 1.596-4.804 4.187-5v-.788c0-.386.283-.698.633-.698.32 0 .584.262.626.603l.006.095v.771h5.546v-.771c0-.386.284-.698.633-.698z"
                                  />
                                </svg>
                              ),
                            },
                            {
                              label: "Article",
                              icon: (
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="18"
                                  height="20"
                                  fill="none"
                                  viewBox="0 0 18 20"
                                >
                                  <path
                                    fill="#666"
                                    d="M12.49 0c2.92 0 4.665 1.92 4.693 5.132v9.659c0 3.257-1.75 5.209-4.693 5.209H5.434c-.377 0-.734-.032-1.07-.095l-.2-.041C2 19.371.74 17.555.74 14.791V5.209c0-.334.019-.654.055-.96C1.114 1.564 2.799 0 5.434 0h7.056z"
                                  />
                                </svg>
                              ),
                            },
                          ].map((btn) => (
                            <div
                              key={btn.label}
                              className={`_feed_inner_text_area_bottom_${btn.label.toLowerCase()} _feed_common`}
                            >
                              <button
                                type="button"
                                className="_feed_inner_text_area_bottom_photo_link"
                              >
                                <span className="_feed_inner_text_area_bottom_photo_iamge _mar_img">
                                  {btn.icon}
                                </span>
                                {btn.label}
                              </button>
                            </div>
                          ))}
                        </div>
                        <div className="_feed_inner_text_area_btn">
                          <button
                            type="button"
                            className="_feed_inner_text_area_btn_link"
                            onClick={handleCreatePost}
                          >
                            <SendIcon /> <span>Post</span>
                          </button>
                        </div>
                      </div>

                      {/* Mobile Composer Actions */}
                      <div className="_feed_inner_text_area_bottom_mobile">
                        <div className="_feed_inner_text_mobile">
                          <div className="_feed_inner_text_area_item">
                            {["photo", "video", "event", "article"].map(
                              (type) => (
                                <div
                                  key={type}
                                  className={`_feed_inner_text_area_bottom_${type} _feed_common`}
                                >
                                  <button
                                    type="button"
                                    className="_feed_inner_text_area_bottom_photo_link"
                                  >
                                    <span className="_feed_inner_text_area_bottom_photo_iamge _mar_img"></span>
                                  </button>
                                </div>
                              ),
                            )}
                          </div>
                          <div className="_feed_inner_text_area_btn">
                            <button
                              type="button"
                              className="_feed_inner_text_area_btn_link"
                            >
                              <SendIcon /> <span>Post</span>
                            </button>
                          </div>
                        </div>
                      </div>
                      {hasNextPage && (
                        <button
                          onClick={() => fetchNextPage()}
                          disabled={isFetchingNextPage}
                        >
                          {isFetchingNextPage ? "Loading..." : "Load More"}
                        </button>
                      )}
                    </div>

                    {/* Posts */}
                    {feedPosts.map((post) => (
                      <PostCard
                        key={post.id}
                        post={post}
                        onLike={() => handleLike(post.id)}
                        onComment={(content: string) =>
                          handleComment(post.id, content)
                        }
                        onReply={(parentId:string, content: string) =>
                          handleReply(post.id, parentId, content)
                        }
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* ── RIGHT SIDEBAR ── */}
              <div className="col-xl-3 col-lg-3 col-md-12 col-sm-12">
                <div className="_layout_right_sidebar_wrap">
                  {/* You Might Like */}
                  <div className="_layout_right_sidebar_inner">
                    <div className="_right_inner_area_info _padd_t24 _padd_b24 _padd_r24 _padd_l24 _b_radious6 _feed_inner_area">
                      <div className="_right_inner_area_info_content _mar_b24">
                        <h4 className="_right_inner_area_info_content_title _title5">
                          You Might Like
                        </h4>
                        <span className="_right_inner_area_info_content_txt">
                          <a
                            className="_right_inner_area_info_content_txt_link"
                            href="#0"
                          >
                            See All
                          </a>
                        </span>
                      </div>
                      <hr className="_underline" />
                      {mightLike.map((p) => (
                        <div
                          key={p.name}
                          className="_right_inner_area_info_ppl"
                        >
                          <div className="_right_inner_area_info_box">
                            <div className="_right_inner_area_info_box_image">
                              <a href="profile.html">
                                <img src={p.img} alt="" className="_ppl_img" />
                              </a>
                            </div>
                            <div className="_right_inner_area_info_box_txt">
                              <a href="profile.html">
                                <h4 className="_right_inner_area_info_box_title">
                                  {p.name}
                                </h4>
                              </a>
                              <p className="_right_inner_area_info_box_para">
                                {p.role}
                              </p>
                            </div>
                          </div>
                          <div className="_right_info_btn_grp">
                            <button
                              type="button"
                              className="_right_info_btn_link"
                            >
                              Ignore
                            </button>
                            <button
                              type="button"
                              className="_right_info_btn_link _right_info_btn_link_active"
                            >
                              Follow
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Your Friends */}
                  <div className="_layout_right_sidebar_inner">
                    <div className="_feed_right_inner_area_card _padd_t24 _padd_b6 _padd_r24 _padd_l24 _b_radious6 _feed_inner_area">
                      <div className="_feed_top_fixed">
                        <div className="_feed_right_inner_area_card_content _mar_b24">
                          <h4 className="_feed_right_inner_area_card_content_title _title5">
                            Your Friends
                          </h4>
                          <span className="_feed_right_inner_area_card_content_txt">
                            <a
                              className="_feed_right_inner_area_card_content_txt_link"
                              href="find-friends.html"
                            >
                              See All
                            </a>
                          </span>
                        </div>
                        <div className="_feed_right_inner_area_card_form">
                          <svg
                            className="_feed_right_inner_area_card_form_svg"
                            xmlns="http://www.w3.org/2000/svg"
                            width="17"
                            height="17"
                            fill="none"
                            viewBox="0 0 17 17"
                          >
                            <circle cx="7" cy="7" r="6" stroke="#666" />
                            <path
                              stroke="#666"
                              strokeLinecap="round"
                              d="M16 16l-3-3"
                            />
                          </svg>
                          <input
                            className="form-control me-2 _feed_right_inner_area_card_form_inpt"
                            type="search"
                            placeholder="input search text"
                            value={friendSearch}
                            onChange={(e) => setFriendSearch(e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="_feed_bottom_fixed">
                        {filteredFriends.map((f, i) => (
                          <div
                            key={i}
                            className={`_feed_right_inner_area_card_ppl${!f.online ? " _feed_right_inner_area_card_ppl_inactive" : ""}`}
                          >
                            <div className="_feed_right_inner_area_card_ppl_box">
                              <div className="_feed_right_inner_area_card_ppl_image">
                                <a href="profile.html">
                                  <img
                                    src={f.img}
                                    alt=""
                                    className="_box_ppl_img"
                                  />
                                </a>
                              </div>
                              <div className="_feed_right_inner_area_card_ppl_txt">
                                <a href="profile.html">
                                  <h4 className="_feed_right_inner_area_card_ppl_title">
                                    {f.name}
                                  </h4>
                                </a>
                                <p className="_feed_right_inner_area_card_ppl_para">
                                  {f.role}
                                </p>
                              </div>
                            </div>
                            <div className="_feed_right_inner_area_card_ppl_side">
                              {f.online ? (
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="14"
                                  height="14"
                                  fill="none"
                                  viewBox="0 0 14 14"
                                >
                                  <rect
                                    width="12"
                                    height="12"
                                    x="1"
                                    y="1"
                                    fill="#0ACF83"
                                    stroke="#fff"
                                    strokeWidth="2"
                                    rx="6"
                                  />
                                </svg>
                              ) : (
                                <span>{f.lastSeen}</span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
