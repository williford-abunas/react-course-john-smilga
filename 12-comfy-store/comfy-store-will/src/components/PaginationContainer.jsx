import { useLoaderData, useLocation, useNavigate } from "react-router";

const PaginationContainer = () => {
  const { meta } = useLoaderData();
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const { page, pageCount } = meta.pagination;

  if (pageCount < 2) return null;

  const pages = Array.from({ length: pageCount }, (_, index) => index + 1);
  const prevPage = page <= 1 ? pageCount : Math.min(page - 1, pageCount);
  const nextPage = page >= pageCount ? 1 : page + 1;

  const handlePageChange = (pageNumber) => {
    const searchParams = new URLSearchParams(search);
    searchParams.set("page", pageNumber);
    navigate(`${pathname}?${searchParams.toString()}`);
  };

  const buttonClasses = "btn btn-sm join-item sm:btn-md";

  return (
    <nav aria-label="Pagination" className="mt-8 flex justify-end max-sm:-mx-6 sm:mt-16">
      <div className="join">
        <button
          type="button"
          className={buttonClasses}
          onClick={() => handlePageChange(prevPage)}
        >
          Prev
        </button>
        {pages.map((pageNumber) => (
          <button
            key={pageNumber}
            type="button"
            aria-current={pageNumber === page ? "page" : undefined}
            className={`${buttonClasses} aria-[current=page]:btn-primary`}
            onClick={() => handlePageChange(pageNumber)}
          >
            {pageNumber}
          </button>
        ))}
        <button
          type="button"
          className={buttonClasses}
          onClick={() => handlePageChange(nextPage)}
        >
          Next
        </button>
      </div>
    </nav>
  );
};

export default PaginationContainer;
