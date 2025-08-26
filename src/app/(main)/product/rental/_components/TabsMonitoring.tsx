import Badge from "@/components/elements/Badge";
import Button from "@/components/elements/Button";
import Pagination from "@/components/elements/Pagination";
import Table from "@/components/elements/Table";
import SearchIcon from "@/components/icons/SearchIcon";

const column = [
  { header: "ID", field: "id" },
  { header: "Product Name", field: "productName" },
  { header: "Product Type", field: "productType" },
  { header: "Plate Number", field: "plateNumber" },
  { header: "Category", field: "category" },
  { header: "Branch", field: "branch" },
  { header: "Location", field: "location" },
  { header: "Customer Name", field: "customerName" },
  { header: "Customer Phone", field: "customerPhone" },
  { header: "Due Date", field: "dueDate" },
  { header: "Is Used Driver", field: "isUsedDriver" },
  { header: "Driver Name", field: "driverName" },
  { header: "Payment Status", field: "paymentStatus" },
  { header: "Action", field: "action" },
];

const data = [
  {
    id: "P001",
    productName: "Honda Civic",
    productType: "Car",
    plateNumber: "B 1234 ABC",
    category: "Category",
    branch: "Branch A",
    location: "Location 1",
    customerName: "John Doe",
    customerPhone: "08123456789",
    dueDate: "2024-01-01",
    isUsedDriver: "Yes",
    driverName: "John Doe",
    paymentStatus: (
      <Badge variant="primary" outline>
        Done
      </Badge>
    ),
  },
  {
    id: "P002",
    productName: "Honda Brio",
    productType: "Small Car",
    plateNumber: "B 1234 ABC",
    category: "Category",
    branch: "Branch B",
    location: "Location 2",
    customerName: "Jane Doe",
    customerPhone: "08123456789",
    dueDate: "2024-01-01",
    isUsedDriver: "Yes",
    driverName: "John Doe",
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
