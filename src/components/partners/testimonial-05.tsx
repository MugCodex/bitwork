import LogoComponent from "../logos/logosComponent";

const Partners = () => (
  <>
    <div className="flex justify-center items-center py-12 px-6">
      <div>
        <h2 className="text-3xl font-semibold text-center tracking-[-0.03em]">
          Trusted by forward-thinking partners and innovators
        </h2>
        <p className="mt-3 text-center text-muted-foreground text-xl w-full md:w-[55%] mx-auto">
          The most popular open source content collaboration platform for tens
          of millions of users at thousands of organizations across the globe
        </p>
      </div>
    </div>

    <LogoComponent />
  </>
);

export default Partners;
