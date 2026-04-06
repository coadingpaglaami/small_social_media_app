/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { loginUser } from "@/features/auth";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useState } from "react";

export const Login = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null); // ✅ clear error on typing

    const { type, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [type === "email" ? "email" : "password"]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // ✅ basic validation
    if (!form.email || !form.password) {
      return setError("Email and password are required");
    }

    try {
      setLoading(true);

      await loginUser(form);

      // ✅ cookies already set by backend
      window.location.href = "/feed";
    } catch (err: any) {
      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Login failed. Please try again.";

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="_social_login_wrapper">
      <div className="_social_login_wrap">
        <div className="container">
          <div className="row align-items-center">
            {/* Left Image */}
            <div className="col-xl-8 col-lg-8 col-md-12 col-sm-12">
              <div className="_social_login_left">
                <div className="_social_login_left_image">
                  <img
                    src="/assets/images/login.png"
                    alt="Image"
                    className="_left_img"
                  />
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="col-xl-4 col-lg-4 col-md-12 col-sm-12">
              <div className="_social_login_content">
                <div className="_social_login_left_logo _mar_b28">
                  <img
                    src="/assets/images/logo.svg"
                    alt="logo"
                    className="_left_logo"
                  />
                </div>

                <p className="_social_login_content_para _mar_b8">
                  Welcome back
                </p>

                <h4 className="_social_login_content_title _titl4 _mar_b50">
                  Login to your account
                </h4>

                <form
                  className="_social_login_form"
                  onSubmit={handleSubmit}
                >
                  <div className="row">
                    <div className="col-12">
                      <div className="_social_login_form_input _mar_b14">
                        <label className="_social_login_label _mar_b8">
                          Email
                        </label>
                        <input
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          className="form-control _social_login_input"
                        />
                      </div>
                    </div>

                    <div className="col-12">
                      <div className="_social_login_form_input _mar_b14">
                        <label className="_social_login_label _mar_b8">
                          Password
                        </label>
                        <input
                          type="password"
                          value={form.password}
                          onChange={handleChange}
                          className="form-control _social_login_input"
                        />
                      </div>
                    </div>
                  </div>

                  {/* ✅ Error UI */}
                  {error && (
                    <p style={{ color: "red", marginBottom: "12px" }}>
                      {error}
                    </p>
                  )}

                  <div className="_social_login_form_btn _mar_t40 _mar_b60">
                    <button
                      type="submit"
                      className="_social_login_form_btn_link _btn1"
                      disabled={loading}
                    >
                      {loading ? "Logging in..." : "Login now"}
                    </button>
                  </div>
                </form>

                <div className="_social_login_bottom_txt">
                  <p className="_social_login_bottom_txt_para">
                    Dont have an account?{" "}
                    <Link href="/register">Create New Account</Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};