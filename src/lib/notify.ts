import { sileo } from "sileo";
import type { SileoOptions } from "sileo";

function notifyFactory(
  type: "success" | "error" | "info" | "warning" | "loading",
) {
  return (message: string, extra?: Partial<SileoOptions>) => {
    const opts: SileoOptions = {
      title: message,
      ...extra,
    };

    switch (type) {
      case "success":
        return sileo.success(opts);
      case "error":
        return sileo.error(opts);
      case "warning":
        return sileo.warning(opts);
      case "loading":
        return sileo.show({ ...opts, type: "loading" });
      case "info":
      default:
        return sileo.info(opts);
    }
  };
}

function notifyPromise<T>(
  promise: Promise<T> | (() => Promise<T>),
  options: {
    loading: string;
    success: string | ((data: T) => string);
    error: string | ((err: unknown) => string);
  },
) {
  return sileo.promise(promise, {
    loading: { title: options.loading },
    success:
      typeof options.success === "function"
        ? (data: T) => ({
            title: (options.success as (data: T) => string)(data),
          })
        : { title: options.success },
    error:
      typeof options.error === "function"
        ? (err: unknown) => ({
            title: (options.error as (err: unknown) => string)(err),
          })
        : { title: options.error },
  });
}

const notify = {
  success: notifyFactory("success"),
  error: notifyFactory("error"),
  info: notifyFactory("info"),
  warning: notifyFactory("warning"),
  loading: notifyFactory("loading"),
  promise: notifyPromise,
  dismiss: sileo.dismiss,
  clear: sileo.clear,
};

export default notify;
