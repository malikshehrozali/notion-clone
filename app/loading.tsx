import { LoaderIcon } from "lucide-react";

const Loading = () => {
  return (
    <div className="h-full w-full flex items-center justify-center">
      <LoaderIcon className="animate-spin" />
    </div>
  );
};

export default Loading;
