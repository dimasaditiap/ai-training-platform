import Badge from "@/components/elements/Badge";
import Button from "@/components/elements/Button";
import Pagination from "@/components/elements/Pagination";
import Table from "@/components/elements/Table";
import SearchIcon from "@/components/icons/SearchIcon";

const column = [
  { header: "ID", field: "id" },
  { header: "Product Name", field: "productName" },
  { header: "Product Type", field: "productType" },
  { header: "Category", field: "category" },
  { header: "Branch", field: "branch" },
  { header: "Location", field: "location" },
  { header: "Floor", field: "floor" },
  { header: "Customer Name", field: "customerName" },
  { header: "Customer Phone", field: "customerPhone" },
  { header: "Due Date", field: "dueDate" },
  { header: "Payment Status", field: "paymentStatus" },
  { header: "Action", field: "action" },
];

const data = [
  {
    id: "P001",
    productName: "Kamar 1",
    productType: "Luxury",
    category: "Category",
    branch: "Branch A",
    location: "Location 1",
    floor: "2nd Floor",
    customerName: "John Doe",
    customerPhone: "08123456789",
    dueDate: "2024-01-01",
    paymentStatus: (
      <Badge variant="primary" outline>
        Done
      </Badge>
    ),
  },
  {
    id: "P002",
    productName: "Kamar 2",
    productType: "Premium",
    category: "Category",
    branch: "Branch B",
    location: "Location 2",
    floor: "2nd Floor",
    customerName: "Jane Doe",
    customerPhone: "08123456789",
    dueDate: "2024-01-01",
    paymentStatus: (
      <Badge variant="danger" outline>
        Not Yet
      </Badge>
    ),
  },
  {
    id: "P003",
    productName: "Kamar 3",
    productType: "Basic",
    category: "Category",
    branch: "Branch C",
    location: "Location 3",
    floor: "3rd Floor",
    customerName: "John Doe",
    customerPhone: "08123456789",
    dueDate: "2024-01-01",
    paymentStatus: (
      <Badge variant="danger" outline>
        Not Yet
      </Badge>
    ),
  },
];

export default function TabsMonitoring() {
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
          <Button variant="primary">Broadcast</Button>
        </div>
      </div>
      <Table
        header={column}
        data={data}
        width={2500}
        onEdit={handleEdit}
        onDetail={handleDetail}
        onDelete={handleDelete}
      />
      <Pagination />
    </>
  );
}
