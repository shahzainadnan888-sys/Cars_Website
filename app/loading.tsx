import { Spinner } from "./components/Spinner";

export default function GlobalLoading() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center">
      <Spinner className="h-12 w-12" />
    </div>
  );
}
