import Badge from "@/components/elements/Badge";
import Button from "@/components/elements/Button";
import Pagination from "@/components/elements/Pagination";
import Table from "@/components/elements/Table";
import SearchIcon from "@/components/icons/SearchIcon";

const column = [
  { header: "ID", field: "id" },
  { header: "Branch", field: "branch" },
  { header: "Location", field: "location" },
  { header: "Room", field: "room" },
  { header: "Table", field: "table" },
  { header: "Status", field: "status" },
  { header: "Action", field: "action" },
];

const data = [
  {
    id: "P001",
    branch: "Branch A",
    location: "Location 1",
    room: "VIP",
    table: "1",
    status: (
      <Badge variant="primary" outline>
        Active
      </Badge>
    ),
  },
  {
    id: "P002",
    branch: "Branch B",
    location: "Location 2",
    room: "Regular",
    table: "2",
    status: (
      <Badge variant="danger" outline>
        Inactive
      </Badge>
    ),
  },
];

export default function TabsQRCode() {
  const handleEdit = (index: number) => {
    console.log(`Edit row ${index}`);
  };

  const handleDetail = (index: number) => {
    console.log(`Detail of row ${index}`);
  };

  const handleDelete = (index: number) => {
    console.log(`Delete row ${index}`);
  };

  return (
    <>
      <div className="flex flex-wrap gap-4 mb-5 items-center">
        <div className="flex flex-row w-full lg:w-fit gap-4">
          <div className="basis-full lg:basis-auto">
            <label className="input input-bordered flex items-center gap-2">
              <input
                type="text"
                className="grow"
                placeholder="Search Anything"
              />
              <SearchIcon />
            </label>
          </div>
          <div>
            <Button variant="neutral">Filter</Button>
          </div>
        </div>
        <div className="ms-auto">
          <Button variant="primary">Action</Button>
        </div>
      </div>
      <Table
        header={column}
        data={data}
        width={1500}
        onEdit={handleEdit}
        onDetail={handleDetail}
        onDelete={handleDelete}
      />
      <Pagination />
    </>
  );
}
