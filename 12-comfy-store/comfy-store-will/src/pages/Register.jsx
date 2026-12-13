import { FormInput, SubmitBtn } from "../components/index.js";
import { Form, Link } from "react-router";

const Register = () => {
  return (
    <section className="h-screen grid place-items-center">
      <Form
        method="post"
        className="card w-96 p-8 bg-base-100 shadow-xl flex flex-col gap-y-4"
      >
        <h4 className="text-2xl font-bold text-center">Register</h4>
        <FormInput label="username" name="username" type="text" />
        <FormInput
          label="email"
          name="identifier"
          type="email"
          defaultValue="test@test.com"
        />
        <FormInput
          label="password"
          name="password"
          type="password"
          defaultValue=""
        />
        <div className="mt-4">
          <SubmitBtn text="register" />
        </div>
        <p className="text-sm text-center">
          Already have an account?{" "}
          <Link to="/login" className="ml-2 link link-hover">
            Login
          </Link>
        </p>
      </Form>
    </section>
  );
};

export default Register;
