"use client";

import { useRegister } from "@/features/auth";
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export const Register = () => {
  const { mutate, isPending, error } = useRegister();
  const router = useRouter();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    repeatPassword: "",
  });

  const [formError, setFormError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormError(null);
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    setFormError(null);

    // Basic validation
    if (
      !form.firstName ||
      !form.lastName ||
      !form.email ||
      !form.password ||
      !form.repeatPassword
    ) {
      return setFormError("All fields are required");
    }

    if (form.password !== form.repeatPassword) {
      return setFormError("Passwords do not match");
    }

    mutate(
      {
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        password: form.password,
      },
      {
        onError: (err: any) => {
          setFormError(err?.message || "Registration failed");
        },
        onSuccess: () => {
          setForm({
            firstName: "",
            lastName: "",
            email: "",
            password: "",
            repeatPassword: "",
          });
          router.push("/login");
        },
      },
    );
  };
  return (
    <div className="_social_registration_wrapper">
      <div className="_social_registration_wrap">
        <div className="container">
          <div className="row align-items-center">
            {/* Left Image */}
            <div className="col-xl-8 col-lg-8 col-md-12 col-sm-12">
              <div className="_social_registration_right">
                <div className="_social_registration_right_image">
                  <img src="/assets/images/registration.png" alt="" />
                </div>
                <div className="_social_registration_right_image_dark">
                  <img src="/assets/images/registration1.png" alt="" />
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="col-xl-4 col-lg-4 col-md-12 col-sm-12">
              <div className="_social_registration_content">
                <div className="_social_registration_right_logo _mar_b28">
                  <img
                    src="/assets/images/logo.svg"
                    className="_right_logo"
                    alt=""
                  />
                </div>

                <p className="_social_registration_content_para _mar_b8">
                  Get Started Now
                </p>

                <h4 className="_social_registration_content_title _titl4 _mar_b50">
                  Registration
                </h4>

                <button
                  type="button"
                  className="_social_registration_content_btn _mar_b40"
                >
                  <img
                    src="/assets/images/google.svg"
                    className="_google_img"
                    alt=""
                  />
                  <span>Register with google</span>
                </button>

                <div className="_social_registration_content_bottom_txt _mar_b40">
                  <span>Or</span>
                </div>

                <form
                  className="_social_registration_form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSubmit();
                  }}
                >
                  <div className="row">
                    {/* First Name */}
                    <div className="col-12">
                      <div className="_social_registration_form_input _mar_b14">
                        <label className="_social_registration_label _mar_b8">
                          First Name
                        </label>
                        <input
                          name="firstName"
                          type="text"
                          value={form.firstName}
                          onChange={handleChange}
                          className="form-control _social_registration_input"
                        />
                      </div>
                    </div>

                    {/* Last Name */}
                    <div className="col-12">
                      <div className="_social_registration_form_input _mar_b14">
                        <label className="_social_registration_label _mar_b8">
                          Last Name
                        </label>
                        <input
                          name="lastName"
                          type="text"
                          value={form.lastName}
                          onChange={handleChange}
                          className="form-control _social_registration_input"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="col-12">
                      <div className="_social_registration_form_input _mar_b14">
                        <label className="_social_registration_label _mar_b8">
                          Email
                        </label>
                        <input
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          className="form-control _social_registration_input"
                        />
                      </div>
                    </div>

                    {/* Password */}
                    <div className="col-12">
                      <div className="_social_registration_form_input _mar_b14">
                        <label className="_social_registration_label _mar_b8">
                          Password
                        </label>
                        <input
                          name="password"
                          type="password"
                          value={form.password}
                          onChange={handleChange}
                          className="form-control _social_registration_input"
                        />
                      </div>
                    </div>

                    {/* Repeat Password */}
                    <div className="col-12">
                      <div className="_social_registration_form_input _mar_b14">
                        <label className="_social_registration_label _mar_b8">
                          Repeat Password
                        </label>
                        <input
                          name="repeatPassword"
                          type="password"
                          value={form.repeatPassword}
                          onChange={handleChange}
                          className="form-control _social_registration_input"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Error State */}
                  {(formError || error) && (
                    <p style={{ color: "red", marginBottom: "10px" }}>
                      {formError || (error as any)?.message}
                    </p>
                  )}

                  <div className="form-check _social_registration_form_check">
                    <input
                      className="form-check-input _social_registration_form_check_input"
                      type="radio"
                      defaultChecked
                    />
                    <label className="_social_registration_form_check_label">
                      I agree to terms & conditions
                    </label>
                  </div>

                  <div className="_social_registration_form_btn _mar_t40 _mar_b60">
                    <button
                      type="submit"
                      disabled={isPending}
                      className="_social_registration_form_btn_link _btn1"
                    >
                      {isPending ? "Registering..." : "Register now"}
                    </button>
                  </div>
                </form>

                <div className="_social_registration_bottom_txt">
                  <p className="_social_registration_bottom_txt_para">
                    Already have an account? <Link href="/login">Login</Link>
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
