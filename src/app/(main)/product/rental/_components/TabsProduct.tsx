import Badge from "@/components/elements/Badge";
import Button from "@/components/elements/Button";
import Pagination from "@/components/elements/Pagination";
import Table from "@/components/elements/Table";
import SearchIcon from "@/components/icons/SearchIcon";

const column = [
  { header: "ID", field: "id" },
  { header: "Image", field: "image" },
  { header: "Product Name", field: "productName" },
  { header: "Product Type", field: "productType" },
  { header: "Plate Number", field: "plateNumber" },
  { header: "Category", field: "category" },
  { header: "Description", field: "description" },
  { header: "Branch", field: "branch" },
  { header: "Location", field: "location" },
  { header: "Price", field: "price" },
  { header: "Tax", field: "tax" },
  { header: "Stock", field: "stock" },
  { header: "Discount", field: "discount" },
  { header: "Add Ons", field: "addons" },
  { header: "Is Used Driver", field: "isUsedDriver" },
  { header: "Driver Name", field: "driverName" },
  { header: "Created At", field: "createdAt" },
  { header: "Updated At", field: "updatedAt" },
  { header: "Product Status", field: "productStatus" },
  { header: "Status", field: "status" },
  { header: "Action", field: "action" },
];

const data = [
  {
    id: "P001",
    image: <u>{"/images/product1.jpg"}</u>,
    productName: "Toyota Avanza",
    description: "Lorem ipsum dolor sit amet",
    productType: "Car",
    plateNumber: "B 1234 ABC",
    category: "Category",
    branch: "Branch A",
    location: "Location 1",
    price: 5000000,
    tax: 50000,
    stock: 120,
    discount: 10,
    addons: (
      <Badge variant="info" outline>
        Click Detail
      </Badge>
    ),
    isUsedDriver: "Yes",
    driverName: "John Doe",
    createdAt: "2024-01-01",
    updatedAt: "2024-05-10",
    productStatus: (
      <Badge variant="primary" outline>
        Ready Stock
      </Badge>
    ),
    status: (
      <Badge variant="primary" outline>
        Active
      </Badge>
    ),
  },
  {
    id: "P002",
    image: <u>{"/images/product2.jpg"}</u>,
    productName: "Toyota Xenia",
    description: "Lorem ipsum dolor sit amet",
    productType: "Car",
    plateNumber: "B 1234 ABC",
    category: "Category",
    branch: "Branch B",
    location: "Location 2",
    price: 12000000,
    tax: 120000,
    stock: 50,
    discount: 5,
    addons: (
      <Badge variant="info" outline>
        Click Detail
      </Badge>
    ),
    isUsedDriver: "Yes",
    driverName: "John Doe",
    createdAt: "2023-08-15",
    updatedAt: "2024-05-20",
    productStatus: (
      <Badge variant="danger" outline>
        Full Booked
      </Badge>
    ),
    status: (
      <Badge variant="primary" outline>
        Active
      </Badge>
    ),
  },
  {
    id: "P003",
    image: <u>{"/images/product3.jpg"}</u>,
    productName: "Honda Brio",
    description: "Lorem ipsum dolor sit amet",
    productType: "Car",
    plateNumber: "B 1234 ABC",
    category: "Category",
    branch: "Branch C",
    location: "Location 3",
    price: 1500000,
    tax: 15000,
    stock: 200,
    discount: 15,
    addons: (
      <Badge variant="info" outline>
        Click Detail
      </Badge>
    ),
    isUsedDriver: "Yes",
    driverName: "John Doe",
    createdAt: "2024-02-20",
    updatedAt: "2024-06-01",
    productStatus: (
      <Badge variant="warning" outline>
        Coming Soon
      </Badge>
    ),
    status: (
      <Badge variant="danger" outline>
        Inactive
      </Badge>
    ),
  },
];

export default function TabsProduct() {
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
          <Button variant="primary">Add Product</Button>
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
