"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/src/stores/authStore";
import { CreatePost } from "@/src/components/posts/CreatePost";
import { PostList } from "@/src/components/posts/PostList";
import { useLogout } from "@/src/hooks/useAuth";

export default function FeedPage() {
  const router = useRouter();
  const { isAuthenticated, user, hydrate, _hydrated } = useAuthStore();
  const logout = useLogout();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [mobileProfileOpen, setMobileProfileOpen] = useState(false);
  const [desktopProfileOpen, setDesktopProfileOpen] = useState(false);
  const [notifyOpen, setNotifyOpen] = useState(false);
  const mobileProfileRef = useRef<HTMLDivElement>(null);
  const desktopProfileRef = useRef<HTMLDivElement>(null);
  const notifyRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (mobileProfileRef.current && !mobileProfileRef.current.contains(e.target as Node)) {
        setMobileProfileOpen(false);
      }
      if (desktopProfileRef.current && !desktopProfileRef.current.contains(e.target as Node)) {
        setDesktopProfileOpen(false);
      }
      if (notifyRef.current && !notifyRef.current.contains(e.target as Node)) {
        setNotifyOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    hydrate();
    const saved = localStorage.getItem("darkMode");
    if (saved === "true") setIsDarkMode(true);
    setMounted(true);
  }, [hydrate]);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("darkMode", String(isDarkMode));
  }, [isDarkMode, mounted]);

  useEffect(() => {
    if (!_hydrated) return;
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [_hydrated, isAuthenticated, router]);

  if (!_hydrated) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div style={{height:"2rem",width:"2rem",border:"2px solid #377DFF",borderTopColor:"transparent",borderRadius:"50%",animation:"spin 1s linear infinite"}} />
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <div className={`_layout _layout_main_wrapper${isDarkMode ? " _dark_wrapper" : ""}`}>
      {/* Dark Mode Toggle */}
      <div className="_layout_mode_swithing_btn">
        <button type="button" className="_layout_swithing_btn_link" onClick={() => setIsDarkMode(!isDarkMode)}>
          <div className="_layout_swithing_btn" style={{ left: isDarkMode ? "calc(100% - 28px)" : "calc(10px + 0px)" }}>
            <div className="_layout_swithing_btn_round"></div>
          </div>
          <div className="_layout_change_btn_ic1" style={{ visibility: isDarkMode ? "hidden" : "visible", opacity: isDarkMode ? 0 : 1 }}>
            <svg width="11" height="16" viewBox="0 0 11 16" fill="none">
              <path fill="#fff" d="M2.727 14.977l.04-.498-.04.498zm-1.72-.49l.489-.11-.489.11zM3.232 1.212L3.514.8l-.282.413zM9.792 8a6.5 6.5 0 00-6.5-6.5v-1a7.5 7.5 0 017.5 7.5h-1zm-6.5 6.5a6.5 6.5 0 006.5-6.5h1a7.5 7.5 0 01-7.5 7.5v-1zm-.525-.02c.173.013.348.02.525.02v1a7.58 7.58 0 01-.605-.024l.08-.997zm-.261-1.83A6.498 6.498 0 005.792 7h1a7.498 7.498 0 01-3.791 6.52l-.495-.87zM5.792 7a6.493 6.493 0 00-2.841-5.374L3.514.8A7.493 7.493 0 016.792 7h-1zm-3.105 8.476c-.528-.042-.985-.077-1.314-.155-.316-.075-.746-.242-.854-.726l.977-.217c-.028-.124-.145-.09.106-.03.237.056.6.086 1.165.131l-.08.997zm.314-1.956c-.622.354-1.045.596-1.31.792a.967.967 0 00-.204.185c-.01.013.027-.038.009-.12l-.977.218a.836.836 0 01.144-.666c.112-.162.27-.3.433-.42.324-.24.814-.519 1.41-.858L3 13.52zM3.292 1.5a.391.391 0 00.374-.285A.382.382 0 003.514.8l-.563.826A.618.618 0 012.702.95a.609.609 0 01.59-.45v1z" />
            </svg>
          </div>
          <div className="_layout_change_btn_ic2" style={{ visibility: isDarkMode ? "visible" : "hidden", opacity: isDarkMode ? 1 : 0 }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="4.389" stroke="#fff" transform="rotate(-90 12 12)" />
              <path stroke="#fff" strokeLinecap="round" d="M3.444 12H1M23 12h-2.444M5.95 5.95L4.222 4.22M19.778 19.779L18.05 18.05M12 3.444V1M12 23v-2.445M18.05 5.95l1.728-1.729M4.222 19.779L5.95 18.05" />
            </svg>
          </div>
        </button>
      </div>
      <div className="_main_layout">
      {/* Desktop Menu */}
      <nav className="navbar navbar-expand-lg navbar-light _header_nav _padd_t10">
        <div className="container _custom_container">
          <div className="_logo_wrap">
            <a className="navbar-brand" href="/feed">
              <img src="/logo.svg" alt="Buddy Script" className="_nav_logo" />
            </a>
          </div>
          <button className="navbar-toggler bg-light" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="_header_nav_collapse">
            <div className="_header_form ms-auto">
              <form className="_header_form_grp">
                <svg className="_header_form_svg" width="17" height="17" viewBox="0 0 17 17" fill="none">
                  <circle cx="7" cy="7" r="6" stroke="#666" />
                  <path stroke="#666" strokeLinecap="round" d="M16 16l-3-3" />
                </svg>
                <input className="form-control me-2 _inpt1" type="search" placeholder="input search text" />
              </form>
            </div>
            <ul className="navbar-nav mb-2 mb-lg-0 _header_nav_list ms-auto _mar_r8">
              <li className="nav-item _header_nav_item">
                <a className="nav-link _header_nav_link_active _header_nav_link" href="/feed">
                  <svg width="18" height="21" viewBox="0 0 18 21" fill="none">
                    <path className="_home_active" stroke="#000" strokeWidth="1.5" strokeOpacity=".6" d="M1 9.924c0-1.552 0-2.328.314-3.01.313-.682.902-1.187 2.08-2.196l1.143-.98C6.667 1.913 7.732 1 9 1c1.268 0 2.333.913 4.463 2.738l1.142.98c1.179 1.01 1.768 1.514 2.081 2.196.314.682.314 1.458.314 3.01v4.846c0 2.155 0 3.233-.67 3.902-.669.67-1.746.67-3.901.67H5.57c-2.155 0-3.232 0-3.902-.67C1 18.002 1 16.925 1 14.77V9.924z" />
                    <path className="_home_active" stroke="#000" strokeOpacity=".6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M11.857 19.341v-5.857a1 1 0 00-1-1H7.143a1 1 0 00-1 1v5.857" />
                  </svg>
                </a>
              </li>
              <li className="nav-item _header_nav_item">
                <a className="nav-link _header_nav_link" href="#">
                  <svg width="26" height="20" viewBox="0 0 26 20" fill="none">
                    <path fill="#000" fillOpacity=".6" fillRule="evenodd" d="M12.79 12.15h.429c2.268.015 7.45.243 7.45 3.732 0 3.466-5.002 3.692-7.415 3.707h-.894c-2.268-.015-7.452-.243-7.452-3.727 0-3.47 5.184-3.697 7.452-3.711l.297-.001h.132zm0 1.75c-2.792 0-6.12.34-6.12 1.962 0 1.585 3.13 1.955 5.864 1.976l.255.002c2.792 0 6.118-.34 6.118-1.958 0-1.638-3.326-1.982-6.118-1.982zm9.343-2.224c2.846.424 3.444 1.751 3.444 2.79 0 .636-.251 1.794-1.931 2.43a.882.882 0 01-1.137-.506.873.873 0 01.51-1.13c.796-.3.796-.633.796-.793 0-.511-.654-.868-1.944-1.06a.878.878 0 01-.741-.996.886.886 0 011.003-.735zm-17.685.735a.878.878 0 01-.742.997c-1.29.19-1.944.548-1.944 1.059 0 .16 0 .491.798.793a.873.873 0 01-.314 1.693.897.897 0 01-.313-.057C.25 16.259 0 15.1 0 14.466c0-1.037.598-2.366 3.446-2.79.485-.06.929.257 1.002.735zM12.789 0c2.96 0 5.368 2.392 5.368 5.33 0 2.94-2.407 5.331-5.368 5.331h-.031a5.329 5.329 0 01-3.782-1.57 5.253 5.253 0 01-1.553-3.764C7.423 2.392 9.83 0 12.789 0zm0 1.75c-1.987 0-3.604 1.607-3.604 3.58a3.526 3.526 0 001.04 2.527 3.58 3.58 0 002.535 1.054l.03.875v-.875c1.987 0 3.605-1.605 3.605-3.58S14.777 1.75 12.789 1.75zm7.27-.607a4.222 4.222 0 013.566 4.172c-.004 2.094-1.58 3.89-3.665 4.181a.88.88 0 01-.994-.745.875.875 0 01.75-.989 2.494 2.494 0 002.147-2.45 2.473 2.473 0 00-2.09-2.443.876.876 0 01-.726-1.005.881.881 0 011.013-.721zm-13.528.72a.876.876 0 01-.726 1.006 2.474 2.474 0 00-2.09 2.446A2.493 2.493 0 005.86 7.762a.875.875 0 11-.243 1.734c-2.085-.29-3.66-2.087-3.664-4.179 0-2.082 1.5-3.837 3.566-4.174a.876.876 0 011.012.72z" />
                  </svg>
                </a>
              </li>
              <li className="nav-item _header_nav_item _header_notify_btn" ref={notifyRef}>
                <span className="nav-link _header_nav_link" onClick={() => setNotifyOpen(!notifyOpen)}>
                  <svg width="20" height="22" viewBox="0 0 20 22" fill="none">
                    <path fill="#000" fillOpacity=".6" fillRule="evenodd" d="M7.547 19.55c.533.59 1.218.915 1.93.915.714 0 1.403-.324 1.938-.916a.777.777 0 011.09-.056c.318.284.344.77.058 1.084-.832.917-1.927 1.423-3.086 1.423h-.002c-1.155-.001-2.248-.506-3.077-1.424a.762.762 0 01.057-1.083.774.774 0 011.092.057zM9.527 0c4.58 0 7.657 3.543 7.657 6.85 0 1.702.436 2.424.899 3.19.457.754.976 1.612.976 3.233-.36 4.14-4.713 4.478-9.531 4.478-4.818 0-9.172-.337-9.528-4.413-.003-1.686.515-2.544.973-3.299l.161-.27c.398-.679.737-1.417.737-2.918C1.871 3.543 4.948 0 9.528 0zm0 1.535c-3.6 0-6.11 2.802-6.11 5.316 0 2.127-.595 3.11-1.12 3.978-.422.697-.755 1.247-.755 2.444.173 1.93 1.455 2.944 7.986 2.944 6.494 0 7.817-1.06 7.988-3.01-.003-1.13-.336-1.681-.757-2.378-.526-.868-1.12-1.851-1.12-3.978 0-2.514-2.51-5.316-6.111-5.316z" />
                  </svg>
                  <span className="_counting">6</span>
                  <div className={`_notification_dropdown${notifyOpen ? " show" : ""}`}>
                    <div className="_notifications_content">
                      <h4 className="_notifications_content_title">Notifications</h4>
                      <div className="_notification_box_right">
                        <button type="button" className="_notification_box_right_link">
                          <svg width="4" height="17" viewBox="0 0 4 17" fill="none">
                            <circle cx="2" cy="2" r="2" fill="#C4C4C4" />
                            <circle cx="2" cy="8" r="2" fill="#C4C4C4" />
                            <circle cx="2" cy="15" r="2" fill="#C4C4C4" />
                          </svg>
                        </button>
                        <div className="_notifications_drop_right">
                          <ul className="_notification_list">
                            <li className="_notification_item"><span className="_notification_link">Mark as all read</span></li>
                            <li className="_notification_item"><span className="_notification_link">Notifications settings</span></li>
                            <li className="_notification_item"><span className="_notification_link">Open Notifications</span></li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="_notifications_drop_box">
                      <div className="_notifications_drop_btn_grp">
                        <button className="_notifications_btn_link">All</button>
                        <button className="_notifications_btn_link1">Unread</button>
                      </div>
                      <div className="_notifications_all">
                        <div className="_notification_box">
                          <div className="_notification_image">
                            <img src="/people1.png" alt="" className="_notify_img" />
                          </div>
                          <div className="_notification_txt">
                            <p className="_notification_para">
                              <span className="_notify_txt_link">Steve Jobs</span> posted a link in your timeline.
                            </p>
                            <div className="_nitification_time"><span>42 minutes ago</span></div>
                          </div>
                        </div>
                        <div className="_notification_box">
                          <div className="_notification_image">
                            <img src="/people2.png" alt="" className="_notify_img" />
                          </div>
                          <div className="_notification_txt">
                            <p className="_notification_para">
                              An admin changed the name of the group <span className="_notify_txt_link">Freelancer usa</span>
                            </p>
                            <div className="_nitification_time"><span>42 minutes ago</span></div>
                          </div>
                        </div>
                        <div className="_notification_box">
                          <div className="_notification_image">
                            <img src="/people3.png" alt="" className="_notify_img" />
                          </div>
                          <div className="_notification_txt">
                            <p className="_notification_para">
                              <span className="_notify_txt_link">Steve Jobs</span> posted a link in your timeline.
                            </p>
                            <div className="_nitification_time"><span>42 minutes ago</span></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </span>
              </li>
              <li className="nav-item _header_nav_item">
                <a className="nav-link _header_nav_link" href="#">
                  <svg width="23" height="22" viewBox="0 0 23 22" fill="none">
                    <path fill="#000" fillOpacity=".6" fillRule="evenodd" d="M11.43 0c2.96 0 5.743 1.143 7.833 3.22 4.32 4.29 4.32 11.271 0 15.562C17.145 20.886 14.293 22 11.405 22c-1.575 0-3.16-.33-4.643-1.012-.437-.174-.847-.338-1.14-.338-.338.002-.793.158-1.232.308-.9.307-2.022.69-2.852-.131-.826-.822-.445-1.932-.138-2.826.152-.44.307-.895.307-1.239 0-.282-.137-.642-.347-1.161C-.57 11.46.322 6.47 3.596 3.22A11.04 11.04 0 0111.43 0zm0 1.535A9.5 9.5 0 004.69 4.307a9.463 9.463 0 00-1.91 10.686c.241.592.474 1.17.474 1.77 0 .598-.207 1.201-.39 1.733-.15.439-.378 1.1-.231 1.245.143.147.813-.085 1.255-.235.53-.18 1.133-.387 1.73-.391.597 0 1.161.225 1.758.463 3.655 1.679 7.98.915 10.796-1.881 3.716-3.693 3.716-9.7 0-13.391a9.5 9.5 0 00-6.74-2.77z" />
                  </svg>
                  <span className="_counting">2</span>
                </a>
              </li>
            </ul>
            <div className="_header_nav_profile" ref={desktopProfileRef}>
              <div className="_header_nav_profile_image">
                {user?.avatar ? (
                  <img src={user.avatar} alt={user.firstName} className="_nav_profile_img" />
                ) : (
                  <div className="_nav_profile_img flex items-center justify-center bg-blue-600 text-white text-sm font-bold">
                    {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                  </div>
                )}
              </div>
              <div className="_header_nav_dropdown" onClick={() => setDesktopProfileOpen(!desktopProfileOpen)}>
                <p className="_header_nav_para">{user?.firstName} {user?.lastName}</p>
                <button className="_header_nav_dropdown_btn" type="button">
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                    <path fill="#112032" d="M5 5l.354.354L5 5.707l-.354-.353L5 5zm4.354-3.646l-4 4-.708-.708 4-4 .708.708zm-4.708 4l-4-4 .708-.708 4 4-.708.708z" />
                  </svg>
                </button>
              </div>
              <div className={`_nav_profile_dropdown _profile_dropdown${desktopProfileOpen ? " show" : ""}`}>
                <div className="_nav_profile_dropdown_info">
                  <div className="_nav_profile_dropdown_image">
                    {user?.avatar ? (
                      <img src={user.avatar} alt={user.firstName} className="_nav_drop_img" />
                    ) : (
                      <div className="_nav_drop_img flex items-center justify-center bg-blue-600 text-white text-sm font-bold">
                        {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div className="_nav_profile_dropdown_info_txt">
                    <h4 className="_nav_dropdown_title">{user?.firstName} {user?.lastName}</h4>
                    <a href="#" className="_nav_drop_profile">View Profile</a>
                  </div>
                </div>
                <hr />
                <ul className="_nav_dropdown_list">
                  <li className="_nav_dropdown_list_item">
                    <button className="_nav_dropdown_link w-full text-left">
                      <div className="_nav_drop_info">
                        <span>
                          <svg width="18" height="19" viewBox="0 0 18 19" fill="none">
                            <path fill="#377DFF" d="M9.584 0c.671 0 1.315.267 1.783.74.468.473.721 1.112.7 1.709l.009.14a.985.985 0 00.136.395c.145.242.382.418.659.488.276.071.57.03.849-.13l.155-.078c1.165-.538 2.563-.11 3.21.991l.58.99a.695.695 0 01.04.081l.055.107c.519 1.089.15 2.385-.838 3.043l-.244.15a1.046 1.046 0 00-.313.339 1.042 1.042 0 00-.11.805c.074.272.255.504.53.66l.158.1c.478.328.823.812.973 1.367.17.626.08 1.292-.257 1.86l-.625 1.022-.094.144c-.735 1.038-2.16 1.355-3.248.738l-.129-.066a1.123 1.123 0 00-.412-.095 1.087 1.087 0 00-.766.31c-.204.2-.317.471-.316.786l-.008.163C11.956 18.022 10.88 19 9.584 19h-1.17c-1.373 0-2.486-1.093-2.484-2.398l-.008-.14a.994.994 0 00-.14-.401 1.066 1.066 0 00-.652-.493 1.12 1.12 0 00-.852.127l-.169.083a2.526 2.526 0 01-1.698.122 2.47 2.47 0 01-1.488-1.154l-.604-1.024-.08-.152a2.404 2.404 0 01.975-3.132l.1-.061c.292-.199.467-.527.467-.877 0-.381-.207-.733-.569-.94l-.147-.092a2.419 2.419 0 01-.724-3.236l.615-.993a2.503 2.503 0 013.366-.912l.126.066c.13.058.269.089.403.09a1.08 1.08 0 001.086-1.068l.008-.185c.049-.57.301-1.106.713-1.513A2.5 2.5 0 018.414 0h1.17z" />
                          </svg>
                        </span>
                        Settings
                      </div>
                      <button type="button" className="_nav_drop_btn_link">
                        <svg width="6" height="10" viewBox="0 0 6 10" fill="none">
                          <path fill="#112032" d="M5 5l.354.354L5.707 5l-.353-.354L5 5zM1.354 9.354l4-4-.708-.708-4 4 .708.708zm4-4.708l-4-4-.708.708 4 4 .708-.708z" opacity=".5" />
                        </svg>
                      </button>
                    </button>
                  </li>
                  <li className="_nav_dropdown_list_item">
                    <button className="_nav_dropdown_link w-full text-left">
                      <div className="_nav_drop_info">
                        <span>
                          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path stroke="#377DFF" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10 19a9 9 0 100-18 9 9 0 000 18z" />
                            <path stroke="#377DFF" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7.38 7.3a2.7 2.7 0 015.248.9c0 1.8-2.7 2.7-2.7 2.7M10 14.5h.009" />
                          </svg>
                        </span>
                        Help
                      </div>
                      <button type="button" className="_nav_drop_btn_link">
                        <svg width="6" height="10" viewBox="0 0 6 10" fill="none">
                          <path fill="#112032" d="M5 5l.354.354L5.707 5l-.353-.354L5 5zM1.354 9.354l4-4-.708-.708-4 4 .708.708zm4-4.708l-4-4-.708.708 4 4 .708-.708z" opacity=".5" />
                        </svg>
                      </button>
                    </button>
                  </li>
                  <li className="_nav_dropdown_list_item">
                    <button onClick={logout} className="_nav_dropdown_link w-full text-left">
                      <div className="_nav_drop_info">
                        <span>
                          <svg width="19" height="19" viewBox="0 0 19 19" fill="none">
                            <path stroke="#377DFF" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6.667 18H2.889A1.889 1.889 0 011 16.111V2.89A1.889 1.889 0 012.889 1h3.778M13.277 14.222L18 9.5l-4.723-4.722M18 9.5H6.667" />
                          </svg>
                        </span>
                        Log Out
                      </div>
                      <button type="button" className="_nav_drop_btn_link">
                        <svg width="6" height="10" viewBox="0 0 6 10" fill="none">
                          <path fill="#112032" d="M5 5l.354.354L5.707 5l-.353-.354L5 5zM1.354 9.354l4-4-.708-.708-4 4 .708.708zm4-4.708l-4-4-.708.708 4 4 .708-.708z" opacity=".5" />
                        </svg>
                      </button>
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className="_header_mobile_menu">
        <div className="_header_mobile_menu_wrap">
          <div className="container _custom_container">
            <div className="_header_mobile_menu">
              <div className="_header_mobile_menu_top_inner">
          <div className="_header_mobile_menu_logo">
                    <a href="/feed" className="_mobile_logo_link">
                      <img src="/logo.svg" alt="Buddy Script" className="_nav_logo" />
                    </a>
                  </div>
                  
                  <div className="_header_mobile_menu_right">
                  <form className="_header_form_grp">
                    <a href="#" className="_header_mobile_search">
                      <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
                        <circle cx="7" cy="7" r="6" stroke="#666" />
                        <path stroke="#666" strokeLinecap="round" d="M16 16l-3-3" />
                      </svg>
                    </a>
                  </form>
                  <div className="_header_mobile_profile" ref={mobileProfileRef} style={{ position: "relative" }}>
                    <button
                      type="button"
                      onClick={() => setMobileProfileOpen(!mobileProfileOpen)}
                      className="_header_mobile_btn_link"
                    >
                      {user?.avatar ? (
                        <img src={user.avatar} alt="" className="_nav_profile_img" style={{ width: 32, height: 32 }} />
                      ) : (
                        <div className="_nav_profile_img flex items-center justify-center bg-blue-600 text-white text-sm font-bold" style={{ width: 32, height: 32 }}>
                          {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                        </div>
                      )}
                    </button>
                    {mobileProfileOpen && (
                      <div className="_mobile_profile_dropdown">
                        <div className="_nav_profile_dropdown_info">
                          <div className="_nav_profile_dropdown_image">
                            {user?.avatar ? (
                              <img src={user.avatar} alt="" className="_nav_drop_img" />
                            ) : (
                              <div className="_nav_drop_img flex items-center justify-center bg-blue-600 text-white text-sm font-bold">
                                {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                              </div>
                            )}
                          </div>
                          <div className="_nav_profile_dropdown_info_txt">
                            <h4 className="_nav_dropdown_title">{user?.firstName} {user?.lastName}</h4>
                          </div>
                        </div>
                        <hr />
                        <ul className="_nav_dropdown_list">
                          <li className="_nav_dropdown_list_item">
                            <button className="_nav_dropdown_link w-full text-left">
                              <div className="_nav_drop_info">
                                <span>
                                  <svg width="14" height="15" viewBox="0 0 18 19" fill="none">
                                    <path fill="#377DFF" d="M9.584 0c.671 0 1.315.267 1.783.74.468.473.721 1.112.7 1.709l.009.14a.985.985 0 00.136.395c.145.242.382.418.659.488.276.071.57.03.849-.13l.155-.078c1.165-.538 2.563-.11 3.21.991l.58.99a.695.695 0 01.04.081l.055.107c.519 1.089.15 2.385-.838 3.043l-.244.15a1.046 1.046 0 00-.313.339 1.042 1.042 0 00-.11.805c.074.272.255.504.53.66l.158.1c.478.328.823.812.973 1.367.17.626.08 1.292-.257 1.86l-.625 1.022-.094.144c-.735 1.038-2.16 1.355-3.248.738l-.129-.066a1.123 1.123 0 00-.412-.095 1.087 1.087 0 00-.766.31c-.204.2-.317.471-.316.786l-.008.163C11.956 18.022 10.88 19 9.584 19h-1.17c-1.373 0-2.486-1.093-2.484-2.398l-.008-.14a.994.994 0 00-.14-.401 1.066 1.066 0 00-.652-.493 1.12 1.12 0 00-.852.127l-.169.083a2.526 2.526 0 01-1.698.122 2.47 2.47 0 01-1.488-1.154l-.604-1.024-.08-.152a2.404 2.404 0 01.975-3.132l.1-.061c.292-.199.467-.527.467-.877 0-.381-.207-.733-.569-.94l-.147-.092a2.419 2.419 0 01-.724-3.236l.615-.993a2.503 2.503 0 013.366-.912l.126.066c.13.058.269.089.403.09a1.08 1.08 0 001.086-1.068l.008-.185c.049-.57.301-1.106.713-1.513A2.5 2.5 0 018.414 0h1.17z" />
                                  </svg>
                                </span>
                                Settings
                              </div>
                            </button>
                          </li>
                          <li className="_nav_dropdown_list_item">
                    <button onClick={logout} className="_nav_dropdown_link w-full text-left">
                              <div className="_nav_drop_info">
                                <span>
                                  <svg width="14" height="15" viewBox="0 0 19 19" fill="none">
                                    <path stroke="#377DFF" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6.667 18H2.889A1.889 1.889 0 011 16.111V2.89A1.889 1.889 0 012.889 1h3.778M13.277 14.222L18 9.5l-4.723-4.722M18 9.5H6.667" />
                                  </svg>
                                </span>
                                Log Out
                              </div>
                            </button>
                          </li>
                        </ul>
                      </div>
                    )}
                  </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="_mobile_navigation_bottom_wrapper">
        <div className="_mobile_navigation_bottom_wrap">
          <ul className="_mobile_navigation_bottom_list">
            <li className="_mobile_navigation_bottom_item">
              <a href="/feed" className="_mobile_navigation_bottom_link _mobile_navigation_bottom_link_active">
                <svg width="24" height="27" viewBox="0 0 24 27" fill="none">
                  <path className="_mobile_svg" fill="#000" fillOpacity=".6" stroke="#666" strokeWidth="1.5" d="M1 13.042c0-2.094 0-3.141.431-4.061.432-.92 1.242-1.602 2.862-2.965l1.571-1.321C8.792 2.232 10.256 1 12 1c1.744 0 3.208 1.232 6.136 3.695l1.572 1.321c1.62 1.363 2.43 2.044 2.86 2.965.432.92.432 1.967.432 4.06v6.54c0 2.908 0 4.362-.92 5.265-.921.904-2.403.904-5.366.904H7.286c-2.963 0-4.445 0-5.365-.904C1 23.944 1 22.49 1 19.581v-6.54z" />
                  <path fill="#fff" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.07 18.497h5.857v7.253H9.07v-7.253z" />
                </svg>
              </a>
            </li>
            <li className="_mobile_navigation_bottom_item">
              <a href="#" className="_mobile_navigation_bottom_link">
                <svg width="27" height="20" viewBox="0 0 27 20" fill="none">
                  <path className="_dark_svg" fill="#000" fillOpacity=".6" fillRule="evenodd" d="M13.334 12.405h.138l.31.001c2.364.015 7.768.247 7.768 3.81 0 3.538-5.215 3.769-7.732 3.784h-.932c-2.364-.015-7.77-.247-7.77-3.805 0-3.543 5.405-3.774 7.77-3.789l.31-.001h.138zm0 1.787c-2.91 0-6.38.348-6.38 2.003 0 1.619 3.263 1.997 6.114 2.018l.266.001c2.91 0 6.379-.346 6.379-1.998 0-1.673-3.469-2.024-6.38-2.024z" />
                </svg>
              </a>
            </li>
            <li className="_mobile_navigation_bottom_item">
              <a href="#" className="_mobile_navigation_bottom_link">
                <svg width="25" height="27" viewBox="0 0 25 27" fill="none">
                  <path className="_dark_svg" fill="#000" fillOpacity=".6" fillRule="evenodd" d="M10.17 23.46c.671.709 1.534 1.098 2.43 1.098.9 0 1.767-.39 2.44-1.099.36-.377.976-.407 1.374-.067.4.34.432.923.073 1.3-1.049 1.101-2.428 1.708-3.886 1.708h-.003c-1.454-.001-2.831-.608-3.875-1.71a.885.885 0 01.072-1.298 1.01 1.01 0 011.374.068zM12.663 0c5.768 0 9.642 4.251 9.642 8.22 0 2.043.549 2.909 1.131 3.827.576.906 1.229 1.935 1.229 3.88-.453 4.97-5.935 5.375-12.002 5.375-6.067 0-11.55-.405-11.998-5.296-.004-2.024.649-3.053 1.225-3.959l.203-.324c.501-.814.928-1.7.928-3.502C3.022 4.25 6.897 0 12.664 0z" />
                </svg>
                <span className="_counting">6</span>
              </a>
            </li>
            <li className="_mobile_navigation_bottom_item">
              <a href="#" className="_mobile_navigation_bottom_link">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path className="_dark_svg" fill="#000" fillOpacity=".6" fillRule="evenodd" d="M12.002 0c3.208 0 6.223 1.239 8.487 3.489 4.681 4.648 4.681 12.211 0 16.86-2.294 2.28-5.384 3.486-8.514 3.486-1.706 0-3.423-.358-5.03-1.097-.474-.188-.917-.366-1.235-.366-.366.003-.859.171-1.335.334-.976.333-2.19.748-3.09-.142-.895-.89-.482-2.093-.149-3.061.164-.477.333-.97.333-1.342 0-.306-.149-.697-.376-1.259C-1 12.417-.032 7.011 3.516 3.49A11.96 11.96 0 0112.002 0z" />
                </svg>
                <span className="_counting">2</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Main Layout */}
      <div className="container _custom_container">
        <div className="_layout_inner_wrap">
          <div className="flex flex-wrap">
            {/* Left Sidebar */}
            <div className="lg:w-1/4 xl:w-1/4 hidden lg:block">
              <div className="_layout_left_sidebar_wrap">
                <div className="_layout_left_sidebar_inner">
                  <div className="_left_inner_area_explore _padd_t24 _padd_b6 _padd_r24 _padd_l24 _b_radious6 _feed_inner_area">
                    <h4 className="_left_inner_area_explore_title _title5 _mar_b24">Explore</h4>
                    <ul className="_left_inner_area_explore_list">
                      <li className="_left_inner_area_explore_item _explore_item">
                        <a href="#" className="_left_inner_area_explore_link">
                          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path fill="#666" d="M10 0c5.523 0 10 4.477 10 10s-4.477 10-10 10S0 15.523 0 10 4.477 0 10 0zm0 1.395a8.605 8.605 0 100 17.21 8.605 8.605 0 000-17.21zm-1.233 4.65l.104.01c.188.028.443.113.668.203 1.026.398 3.033 1.746 3.8 2.563l.223.239.08.092a1.16 1.16 0 01.025 1.405c-.04.053-.086.105-.19.215l-.269.28c-.812.794-2.57 1.971-3.569 2.391-.277.117-.675.25-.865.253a1.167 1.167 0 01-1.07-.629c-.053-.104-.12-.353-.171-.586l-.051-.262c-.093-.57-.143-1.437-.142-2.347l.001-.288c.01-.858.063-1.64.157-2.147.037-.207.12-.563.167-.678.104-.25.291-.45.523-.575a1.15 1.15 0 01.58-.14z" />
                          </svg>
                          Learning
                        </a>
                        <span className="_left_inner_area_explore_link_txt">New</span>
                      </li>
                      <li className="_left_inner_area_explore_item">
                        <a href="#" className="_left_inner_area_explore_link">
                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="24" fill="none" viewBox="0 0 22 24">
														<path fill="#666" d="M14.96 2c3.101 0 5.159 2.417 5.159 5.893v8.214c0 3.476-2.058 5.893-5.16 5.893H6.989c-3.101 0-5.159-2.417-5.159-5.893V7.893C1.83 4.42 3.892 2 6.988 2h7.972zm0 1.395H6.988c-2.37 0-3.883 1.774-3.883 4.498v8.214c0 2.727 1.507 4.498 3.883 4.498h7.972c2.375 0 3.883-1.77 3.883-4.498V7.893c0-2.727-1.508-4.498-3.883-4.498zM7.036 9.63c.323 0 .59.263.633.604l.005.094v6.382c0 .385-.285.697-.638.697-.323 0-.59-.262-.632-.603l-.006-.094v-6.382c0-.385.286-.697.638-.697zm3.97-3.053c.323 0 .59.262.632.603l.006.095v9.435c0 .385-.285.697-.638.697-.323 0-.59-.262-.632-.603l-.006-.094V7.274c0-.386.286-.698.638-.698zm3.905 6.426c.323 0 .59.262.632.603l.006.094v3.01c0 .385-.285.697-.638.697-.323 0-.59-.262-.632-.603l-.006-.094v-3.01c0-.385.286-.697.638-.697z" />
													</svg>
                          Insights
                        </a>
                      </li>
                      <li className="_left_inner_area_explore_item">
                        <a href="#" className="_left_inner_area_explore_link">
                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="24" fill="none" viewBox="0 0 22 24">
														<path fill="#666" d="M9.032 14.456l.297.002c4.404.041 6.907 1.03 6.907 3.678 0 2.586-2.383 3.573-6.615 3.654l-.589.005c-4.588 0-7.203-.972-7.203-3.68 0-2.704 2.604-3.659 7.203-3.659zm0 1.5l-.308.002c-3.645.038-5.523.764-5.523 2.157 0 1.44 1.99 2.18 5.831 2.18 3.847 0 5.832-.728 5.832-2.159 0-1.44-1.99-2.18-5.832-2.18zm8.53-8.037c.347 0 .634.282.679.648l.006.102v1.255h1.185c.38 0 .686.336.686.75 0 .38-.258.694-.593.743l-.093.007h-1.185v1.255c0 .414-.307.75-.686.75-.347 0-.634-.282-.68-.648l-.005-.102-.001-1.255h-1.183c-.379 0-.686-.336-.686-.75 0-.38.258-.694.593-.743l.093-.007h1.183V8.669c0-.414.308-.75.686-.75zM9.031 2c2.698 0 4.864 2.369 4.864 5.319 0 2.95-2.166 5.318-4.864 5.318-2.697 0-4.863-2.369-4.863-5.318C4.17 4.368 6.335 2 9.032 2zm0 1.5c-1.94 0-3.491 1.697-3.491 3.819 0 2.12 1.552 3.818 3.491 3.818 1.94 0 3.492-1.697 3.492-3.818 0-2.122-1.551-3.818-3.492-3.818z"></path>
													</svg>
                          Find friends
                        </a>
                      </li>
                      <li className="_left_inner_area_explore_item">
                        <a href="#" className="_left_inner_area_explore_link">
                          <svg width="22" height="24" viewBox="0 0 22 24" fill="none">
                            <path fill="#666" d="M13.704 2c2.8 0 4.585 1.435 4.585 4.258V20.33c0 .443-.157.867-.436 1.18-.279.313-.658.489-1.063.489a1.456 1.456 0 01-.708-.203l-5.132-3.134-5.112 3.14c-.615.36-1.361.194-1.829-.405l-.09-.126-.085-.155a1.913 1.913 0 01-.176-.786V6.434C3.658 3.5 5.404 2 8.243 2h5.46z" />
                          </svg>
                          Bookmarks
                        </a>
                      </li>
                      <li className="_left_inner_area_explore_item">
                        <a href="#" className="_left_inner_area_explore_link">
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                            <circle cx="9" cy="7" r="4" />
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                          </svg>
                          Group
                        </a>
                      </li>
                      <li className="_left_inner_area_explore_item _explore_item">
                        <a href="#" className="_left_inner_area_explore_link">
                          <svg width="22" height="24" viewBox="0 0 22 24" fill="none">
                            <path fill="#666" d="M7.625 2c.315-.015.642.306.645.69.003.309.234.558.515.558h.928c1.317 0 2.402 1.169 2.419 2.616v.24h2.604c2.911-.026 5.255 2.337 5.377 5.414.005.12.006.245.004.368v4.31c.062 3.108-2.21 5.704-5.064 5.773-.117.003-.228 0-.34-.005a199.325 199.325 0 01-7.516 0c-2.816.132-5.238-2.292-5.363-5.411a6.262 6.262 0 01-.004-.371V11.87c-.03-1.497.48-2.931 1.438-4.024.956-1.094 2.245-1.714 3.629-1.746a3.28 3.28 0 01.342.005l3.617-.001v-.231c-.008-.676-.522-1.23-1.147-1.23h-.93c-.973 0-1.774-.866-1.785-1.937-.003-.386.28-.701.631-.705z" />
                          </svg>
                          Gaming
                        </a>
                        <span className="_left_inner_area_explore_link_txt">New</span>
                      </li>
                      <li className="_left_inner_area_explore_item">
                        <a href="#" className="_left_inner_area_explore_link">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path fill="#666" d="M12.616 2c.71 0 1.388.28 1.882.779.495.498.762 1.17.74 1.799l.009.147c.017.146.065.286.144.416.152.255.402.44.695.514.292.074.602.032.896-.137l.164-.082c1.23-.567 2.705-.117 3.387 1.043l.613 1.043c.017.027.03.056.043.085l.057.111a2.537 2.537 0 01-.884 3.204l-.257.159a1.102 1.102 0 00-.33.356 1.093 1.093 0 00-.117.847c.078.287.27.53.56.695l.166.105c.505.346.869.855 1.028 1.439.18.659.083 1.36-.272 1.957l-.66 1.077-.1.152c-.774 1.092-2.279 1.425-3.427.776l-.136-.069a1.19 1.19 0 00-.435-.1 1.128 1.128 0 00-1.143 1.154l-.008.171C15.12 20.971 13.985 22 12.616 22h-1.235c-1.449 0-2.623-1.15-2.622-2.525l-.008-.147a1.045 1.045 0 00-.148-.422 1.125 1.125 0 00-.688-.519c-.29-.076-.6-.035-.9.134l-.177.087a2.674 2.674 0 01-1.794.129 2.606 2.606 0 01-1.57-1.215l-.637-1.078-.085-.16a2.527 2.527 0 011.03-3.296l.104-.065c.309-.21.494-.554.494-.923 0-.401-.219-.772-.6-.989l-.156-.097a2.542 2.542 0 01-.764-3.407l.65-1.045a2.646 2.646 0 013.552-.96l.134.07c.135.06.283.093.425.094.626 0 1.137-.492 1.146-1.124l.009-.194a2.54 2.54 0 01.752-1.593A2.642 2.642 0 0111.381 2h1.235z" />
                          </svg>
                          Settings
                        </a>
                      </li>
                      <li className="_left_inner_area_explore_item">
                        <a href="#" className="_left_inner_area_explore_link">
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2">
                            <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                            <polyline points="17 21 17 13 7 13 7 21" />
                            <polyline points="7 3 7 8 15 8" />
                          </svg>
                          Save post
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="_layout_left_sidebar_inner _mar_t20">
                  <div className="_left_inner_area_suggest _padd_t24 _padd_b6 _padd_r24 _padd_l24 _b_radious6 _feed_inner_area">
                    <div className="_left_inner_area_suggest_content _mar_b24">
                      <h4 className="_left_inner_area_suggest_content_title _title5">Suggested People</h4>
                      <span className="_left_inner_area_suggest_content_txt">
                        <a className="_left_inner_area_suggest_content_txt_link" href="#">See All</a>
                      </span>
                    </div>
                    <div className="_left_inner_area_suggest_info">
                      <div className="_left_inner_area_suggest_info_box">
                        <div className="_left_inner_area_suggest_info_image">
                          <img src="/people1.png" alt="Steve Jobs" className="_info_img" />
                        </div>
                        <div className="_left_inner_area_suggest_info_txt">
                          <h4 className="_left_inner_area_suggest_info_title">Steve Jobs</h4>
                          <p className="_left_inner_area_suggest_info_para">CEO of Apple</p>
                        </div>
                      </div>
                      <div className="_left_inner_area_suggest_info_link">
                        <a href="#" className="_info_link">Connect</a>
                      </div>
                    </div>
                    <div className="_left_inner_area_suggest_info">
                      <div className="_left_inner_area_suggest_info_box">
                        <div className="_left_inner_area_suggest_info_image">
                          <img src="/people2.png" alt="Ryan Roslansky" className="_info_img1" />
                        </div>
                        <div className="_left_inner_area_suggest_info_txt">
                          <h4 className="_left_inner_area_suggest_info_title">Ryan Roslansky</h4>
                          <p className="_left_inner_area_suggest_info_para">CEO of Linkedin</p>
                        </div>
                      </div>
                      <div className="_left_inner_area_suggest_info_link">
                        <a href="#" className="_info_link">Connect</a>
                      </div>
                    </div>
                    <div className="_left_inner_area_suggest_info">
                      <div className="_left_inner_area_suggest_info_box">
                        <div className="_left_inner_area_suggest_info_image">
                          <img src="/people3.png" alt="Dylan Field" className="_info_img1" />
                        </div>
                        <div className="_left_inner_area_suggest_info_txt">
                          <h4 className="_left_inner_area_suggest_info_title">Dylan Field</h4>
                          <p className="_left_inner_area_suggest_info_para">CEO of Figma</p>
                        </div>
                      </div>
                      <div className="_left_inner_area_suggest_info_link">
                        <a href="#" className="_info_link">Connect</a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Events */}
                <div className="_layout_left_sidebar_inner _mar_t20">
                  <div className="_left_inner_area_event _padd_t24 _padd_b6 _padd_r24 _padd_l24 _b_radious6 _feed_inner_area">
                    <div className="_left_inner_event_content">
                      <h4 className="_title5">Events</h4>
                      <a href="#" className="_left_inner_event_link">See all</a>
                    </div>
                    <a className="_left_inner_event_card_link" href="#">
                      <div className="_left_inner_event_card">
                        <div className="_left_inner_event_card_iamge">
                          <img src="/feed_event1.png" alt="Event" className="_card_img w-full rounded" />
                        </div>
                        <div className="_left_inner_event_card_content">
                          <div className="_left_inner_card_date">
                            <p className="_left_inner_card_date_para">10</p>
                            <p className="_left_inner_card_date_para1">Jul</p>
                          </div>
                          <div className="_left_inner_card_txt">
                            <h4 className="_left_inner_event_card_title">UI/UX Designer Meetup</h4>
                          </div>
                        </div>
                        <hr className="_underline" />
                        <div className="_left_inner_event_bottom">
                          <p className="_left_iner_event_bottom">17 People Going</p>
                          <button className="_left_iner_event_bottom_link">Going</button>
                        </div>
                      </div>
                    </a>
                    <a className="_left_inner_event_card_link" href="#">
                      <div className="_left_inner_event_card">
                        <div className="_left_inner_event_card_iamge">
                          <img src="/feed_event1.png" alt="Event" className="_card_img w-full rounded" />
                        </div>
                        <div className="_left_inner_event_card_content">
                          <div className="_left_inner_card_date">
                            <p className="_left_inner_card_date_para">15</p>
                            <p className="_left_inner_card_date_para1">Aug</p>
                          </div>
                          <div className="_left_inner_card_txt">
                            <h4 className="_left_inner_event_card_title">Design Meetup Conference</h4>
                          </div>
                        </div>
                        <hr className="_underline" />
                        <div className="_left_inner_event_bottom">
                          <p className="_left_iner_event_bottom">24 People Going</p>
                          <button className="_left_iner_event_bottom_link">Going</button>
                        </div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:w-1/2 xl:w-1/2 px-3 _layout_center_wrap">
              <div className="_layout_center_area">
                {/* Stories - Desktop */}
                <div className="_feed_inner_ppl_card _mar_b16 _feed_inner_area _b_radious6 _padd_t24 _padd_b24 _padd_r24 _padd_l24">
                  <div className="_feed_inner_story_arrow">
                    <button type="button" className="_feed_inner_story_arrow_btn">
                      <svg width="9" height="8" viewBox="0 0 9 8" fill="none">
                        <path fill="#fff" d="M8 4l.366-.341.318.341-.318.341L8 4zm-7 .5a.5.5 0 010-1v1zM5.566.659l2.8 3-.732.682-2.8-3L5.566.66zm2.8 3.682l-2.8 3-.732-.682 2.8-3 .732.682zM8 4.5H1v-1h7v1z" />
                      </svg>
                    </button>
                  </div>
                  <div className="grid" style={{gridTemplateColumns:"repeat(4,1fr)",gap:"1rem"}}>
                    <div>
                      <div className="_feed_inner_profile_story _b_radious6">
                        <div className="_feed_inner_profile_story_image">
                          <img src="/card_ppl1.png" alt="Your Story" className="w-full" />
                          <div className="_feed_inner_story_txt">
                            <div className="_feed_inner_story_btn">
                              <button className="_feed_inner_story_btn_link">
                                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                                  <path stroke="#fff" strokeLinecap="round" d="M.5 4.884h9M4.884 9.5v-9" />
                                </svg>
                              </button>
                            </div>
                            <p className="_feed_inner_story_para">Your Story</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    {[2, 3, 4].map((i) => (
                      <div key={i} className={i === 4 ? "_custom_none" : i === 3 ? "_custom_mobile_none" : ""}>
                        <div className="_feed_inner_public_story _b_radious6">
                          <div className="_feed_inner_public_story_image">
                            <img src={`/card_ppl${i}.png`} alt={`Story ${i}`} className="w-full" />
                            <div className="_feed_inner_pulic_story_txt">
                              <p className="_feed_inner_pulic_story_para">
                                {["", "Steve Jobs", "Ryan R", "Dylan F"][i - 1]}
                              </p>
                            </div>
                            <div className="_feed_inner_public_mini">
                              <img src="/mini_pic.png" alt="avatar" className="_public_mini_img" />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stories - Mobile */}
                <div className="_feed_inner_ppl_card_mobile _mar_b16">
                  <div className="_feed_inner_ppl_card_area">
                    <ul className="_feed_inner_ppl_card_area_list">
                      <li className="_feed_inner_ppl_card_area_item">
                        <a href="#" className="_feed_inner_ppl_card_area_link">
                          <div className="_feed_inner_ppl_card_area_story">
                            <img src="/mobile_story_img.png" alt="" className="_card_story_img" />
                            <div className="_feed_inner_ppl_btn">
                              <button className="_feed_inner_ppl_btn_link" type="button">
                                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                  <path stroke="#fff" strokeLinecap="round" strokeLinejoin="round" d="M6 2.5v7M2.5 6h7" />
                                </svg>
                              </button>
                            </div>
                          </div>
                          <p className="_feed_inner_ppl_card_area_link_txt">Your Story</p>
                        </a>
                      </li>
                      <li className="_feed_inner_ppl_card_area_item">
                        <a href="#" className="_feed_inner_ppl_card_area_link">
                          <div className="_feed_inner_ppl_card_area_story_active">
                            <img src="/mobile_story_img1.png" alt="" className="_card_story_img1" />
                          </div>
                          <p className="_feed_inner_ppl_card_area_txt">Ryan...</p>
                        </a>
                      </li>
                      <li className="_feed_inner_ppl_card_area_item">
                        <a href="#" className="_feed_inner_ppl_card_area_link">
                          <div className="_feed_inner_ppl_card_area_story_inactive">
                            <img src="/mobile_story_img2.png" alt="" className="_card_story_img1" />
                          </div>
                          <p className="_feed_inner_ppl_card_area_txt">Ryan...</p>
                        </a>
                      </li>
                      <li className="_feed_inner_ppl_card_area_item">
                        <a href="#" className="_feed_inner_ppl_card_area_link">
                          <div className="_feed_inner_ppl_card_area_story_active">
                            <img src="/mobile_story_img1.png" alt="" className="_card_story_img1" />
                          </div>
                          <p className="_feed_inner_ppl_card_area_txt">Ryan...</p>
                        </a>
                      </li>
                      <li className="_feed_inner_ppl_card_area_item">
                        <a href="#" className="_feed_inner_ppl_card_area_link">
                          <div className="_feed_inner_ppl_card_area_story_inactive">
                            <img src="/mobile_story_img2.png" alt="" className="_card_story_img1" />
                          </div>
                          <p className="_feed_inner_ppl_card_area_txt">Ryan...</p>
                        </a>
                      </li>
                      <li className="_feed_inner_ppl_card_area_item">
                        <a href="#" className="_feed_inner_ppl_card_area_link">
                          <div className="_feed_inner_ppl_card_area_story_active">
                            <img src="/mobile_story_img1.png" alt="" className="_card_story_img1" />
                          </div>
                          <p className="_feed_inner_ppl_card_area_txt">Ryan...</p>
                        </a>
                      </li>
                      <li className="_feed_inner_ppl_card_area_item">
                        <a href="#" className="_feed_inner_ppl_card_area_link">
                          <div className="_feed_inner_ppl_card_area_story">
                            <img src="/mobile_story_img.png" alt="" className="_card_story_img" />
                          </div>
                          <p className="_feed_inner_ppl_card_area_txt">Ryan...</p>
                        </a>
                      </li>
                      <li className="_feed_inner_ppl_card_area_item">
                        <a href="#" className="_feed_inner_ppl_card_area_link">
                          <div className="_feed_inner_ppl_card_area_story_active">
                            <img src="/mobile_story_img1.png" alt="" className="_card_story_img1" />
                          </div>
                          <p className="_feed_inner_ppl_card_area_txt">Ryan...</p>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>

                <CreatePost />
                <PostList />
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="lg:w-1/4 xl:w-1/4 hidden lg:block px-3">
              <div className="_layout_right_sidebar_wrap">
                <div className="_layout_right_sidebar_inner">
                  <div className="_right_inner_area_info _padd_t24 _padd_b24 _padd_r24 _padd_l24 _b_radious6 _feed_inner_area">
                    <div className="_right_inner_area_info_content _mar_b24">
                      <h4 className="_right_inner_area_info_content_title _title5">You Might Like</h4>
                      <span className="_right_inner_area_info_content_txt">
                        <a className="_right_inner_area_info_content_txt_link" href="#">See All</a>
                      </span>
                    </div>
                    <hr className="_underline" />
                    <div className="_right_inner_area_info_ppl">
                      <div className="_right_inner_area_info_box">
                        <div className="_right_inner_area_info_box_image">
                          <img src="/Avatar.png" alt="Avatar" className="_ppl_img" />
                        </div>
                        <div className="_right_inner_area_info_box_txt">
                          <h4 className="_right_inner_area_info_box_title">Radovan SkillArena</h4>
                          <p className="_right_inner_area_info_box_para">Founder & CEO at Trophy</p>
                        </div>
                      </div>
                      <div className="_right_info_btn_grp">
                        <button type="button" className="_right_info_btn_link">Ignore</button>
                        <button type="button" className="_right_info_btn_link _right_info_btn_link_active">Follow</button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="_layout_right_sidebar_inner">
                  <div className="_feed_right_inner_area_card _padd_t24 _padd_b6 _padd_r24 _padd_l24 _b_radious6 _feed_inner_area">
                    <div className="_feed_top_fixed">
                      <div className="_feed_right_inner_area_card_content _mar_b24">
                        <h4 className="_feed_right_inner_area_card_content_title _title5">Your Friends</h4>
                        <span className="_feed_right_inner_area_card_content_txt">
                          <a className="_feed_right_inner_area_card_content_txt_link" href="#">See All</a>
                        </span>
                      </div>
                      <form className="_feed_right_inner_area_card_form">
                        <svg className="_feed_right_inner_area_card_form_svg" width="17" height="17" viewBox="0 0 17 17" fill="none">
                          <circle cx="7" cy="7" r="6" stroke="#666" />
                          <path stroke="#666" strokeLinecap="round" d="M16 16l-3-3" />
                        </svg>
                        <input className="_feed_right_inner_area_card_form_inpt" type="search" placeholder="input search text" />
                      </form>
                    </div>
                    <div className="_feed_bottom_fixed">
                      {[
                        { name: "Steve Jobs", title: "CEO of Apple", time: "5 minute ago", active: false, img: 1 },
                        { name: "Ryan Roslansky", title: "CEO of Linkedin", time: null, active: true, img: 2 },
                        { name: "Dylan Field", title: "CEO of Figma", time: null, active: true, img: 3 },
                        { name: "Steve Jobs", title: "CEO of Apple", time: "5 minute ago", active: false, img: 1 },
                        { name: "Ryan Roslansky", title: "CEO of Linkedin", time: null, active: true, img: 2 },
                        { name: "Dylan Field", title: "CEO of Figma", time: null, active: true, img: 3 },
                        { name: "Steve Jobs", title: "CEO of Apple", time: "5 minute ago", active: false, img: 1 },
                      ].map((friend, i) => (
                        <div key={i} className={friend.active ? "_feed_right_inner_area_card_ppl" : "_feed_right_inner_area_card_ppl _feed_right_inner_area_card_ppl_inactive"}>
                          <div className="_feed_right_inner_area_card_ppl_box">
                            <div className="_feed_right_inner_area_card_ppl_image">
                              <img src={`/people${friend.img}.png`} alt={friend.name} className="_box_ppl_img" />
                            </div>
                            <div className="_feed_right_inner_area_card_ppl_txt">
                              <h4 className="_feed_right_inner_area_card_ppl_title">{friend.name}</h4>
                              <p className="_feed_right_inner_area_card_ppl_para">{friend.title}</p>
                            </div>
                          </div>
                          <div className="_feed_right_inner_area_card_ppl_side">
                            {friend.time ? (
                              <span>{friend.time}</span>
                            ) : (
                              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                <rect width="12" height="12" x="1" y="1" fill="#0ACF83" stroke="#fff" strokeWidth="2" rx="6" />
                              </svg>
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
}
