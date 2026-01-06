import Footer from "@/components/common/Footer";
import FrontPageButton from "@/components/common/FrontPageButton";
import Header from "@/components/common/Header";
import Image from "next/image";

const page = () => {
  return (
    <>
      <Header />
      <div
        className={`flex flex-col h-[90vh] w-full lg:gap-4 gap-5 items-center justify-center mt-[10vh]`}
      >
        <h2 className="text-center font-bold text-3xl sm:text-5xl md:text-6xl max-w-3xl">
          Your Ideas, Docs, Notes and Whiteboards. <br />
          Everything At One Platform! <br />
          Welcome To <span className="underline">Malik Saas!</span>
        </h2>
        <p className="max-w-3xl text-center">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Animi,
          eveniet.
        </p>
        <FrontPageButton />
        <div className="dark:hidden">
          <Image
            src={"/front man.webp"}
            alt="Front Man"
            width={500}
            className="dark:hidden"
            height={500}
          />
        </div>
        <div className="hidden dark:block">
          <Image
            src={"/front man dark.webp"}
            alt="Front Man"
            width={500}
            className="light:hidden"
            height={500}
          />
        </div>
      </div>
      <Footer />
    </>
  );
};

export default page;
