/* eslint-disable @next/next/no-img-element */
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="_layout_main_wrapper">
      {/* Shapes (shared) */}
      <div className="_shape_one">
        <img src="/assets/images/shape1.svg" className="_shape_img" alt="" />
        <img src="/assets/images/dark_shape.svg" className="_dark_shape" alt="" />
      </div>

      <div className="_shape_two">
        <img src="/assets/images/shape2.svg" className="_shape_img" alt="" />
        <img
          src="/assets/images/dark_shape1.svg"
          className="_dark_shape _dark_shape_opacity"
          alt=""
        />
      </div>

      <div className="_shape_three">
        <img src="/assets/images/shape3.svg" className="_shape_img" alt="" />
        <img
          src="/assets/images/dark_shape2.svg"
          className="_dark_shape _dark_shape_opacity"
          alt=""
        />
      </div>

      {children}
    </section>
  );
}