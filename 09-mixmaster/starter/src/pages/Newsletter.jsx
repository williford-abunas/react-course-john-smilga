import axios from "axios";
import { Form, redirect, useNavigation } from "react-router-dom";
import { toast } from "react-toastify";

const newsletterUrl = "https://www.course-api.com/cocktails-newsletter";

export const action = async ({ request }) => {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);

  try {
    const response = await axios.post(newsletterUrl, data);
    toast.success(response.data.msg);
    return redirect("/");
  } catch (error) {
    const apiMessage =
      error?.response?.data?.msg ?? error?.response?.data?.message;
    const status = error?.response?.status;
    const message =
      typeof apiMessage === "string"
        ? apiMessage
        : `Newsletter signup failed${status ? ` (${status})` : ""}. Check your details and try again.`;
    toast.error(message);
    return { error: message };
  }
};

const Newsletter = () => {
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";

  return (
    <Form
      method="post"
      className="mx-auto my-12 w-full max-w-150 rounded bg-white px-8 py-8 shadow-md sm:px-10"
    >
      <h1 className="mb-8 text-center text-lg! font-bold text-slate-900 sm:text-xl! md:text-2xl!">
        Our Newsletter
      </h1>
      <div className="mb-5">
        <label
          htmlFor="name"
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          Name
        </label>
        <input
          type="text"
          name="name"
          id="name"
          autoComplete="given-name"
          required
          className="w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 outline-none focus:border-(--primary-500) focus:ring-2 focus:ring-(--primary-200)"
        />
      </div>
      <div className="mb-5">
        <label
          htmlFor="lastName"
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          Last name
        </label>
        <input
          type="text"
          name="lastName"
          id="lastName"
          autoComplete="family-name"
          required
          className="w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 outline-none focus:border-(--primary-500) focus:ring-2 focus:ring-(--primary-200)"
        />
      </div>
      <div className="mb-6">
        <label
          htmlFor="email"
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          Email
        </label>
        <input
          type="email"
          name="email"
          id="email"
          autoComplete="email"
          required
          className="w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 outline-none focus:border-(--primary-500) focus:ring-2 focus:ring-(--primary-200)"
        />
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded bg-(--primary-500) px-4 py-2 font-medium capitalize text-white transition-colors hover:bg-(--primary-700) focus:outline-none focus:ring-2 focus:ring-(--primary-500) focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Submitting..." : "Submit"}
      </button>
    </Form>
  );
};

export default Newsletter;
