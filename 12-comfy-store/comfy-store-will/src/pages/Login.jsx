import { FormInput, SubmitBtn } from "../components/index.js";
import { Form, Link } from "react-router";

const Login = () => {
  return (
    <section className="h-screen grid place-items-center">
      <Form
        method="post"
        className="card w-96 p-8 bg-base-100 shadow-xl flex flex-col gap-y-4"
      >
        <h4 className="text-2xl font-bold text-center">Login</h4>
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
          <SubmitBtn text="login" />
        </div>
        <button
          type="button"
          className="btn btn-secondary btn-block capitalize"
        >
          Guest User
        </button>
        <p className="text-sm text-center">
          Don't have an account?{" "}
          <Link to="/register" className="ml-2 link link-hover">
            Register
          </Link>
        </p>
      </Form>
    </section>
  );
};

export default Login;
