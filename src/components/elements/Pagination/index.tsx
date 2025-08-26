import ChevronLeftIcon from "@/components/icons/ChevronLeftIcon";
import ChevronRightIcon from "@/components/icons/ChevronRightIcon";

const Pagination = () => {
  return (
    <div className="flex justify-center lg:justify-end mt-5">
      <div className="join gap-2">
        <button className="join-item btn btn-outline p-2 text-white bg-[#02542D] border-[#02542D]">
          <ChevronLeftIcon />
        </button>
        {/* Active Sample */}
        <button className="btn rounded-md p-2 lg:p-4 bg-[#009951] text-white border border-[#009951]">
          1
        </button>
        <button className="btn rounded-md p-2 lg:p-4 bg-white border border-[#02542D]">
          2
        </button>
        <button className="btn rounded-md p-2 lg:p-4 bg-white bg-transparent border-0">
          ...
        </button>
        <button className="btn rounded-md p-2 lg:p-4 bg-white border border-[#02542D]">
          99
        </button>
        <button className="btn rounded-md p-2 lg:p-4 bg-white border border-[#02542D]">
          100
        </button>
        <button className="join-item btn btn-outline p-2 text-white bg-[#02542D] border-[#02542D]">
          <ChevronRightIcon />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
